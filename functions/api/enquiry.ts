/**
 * Cloudflare Pages Function: /api/enquiry
 *
 * Security-hardened server-side enquiry handler:
 * - Zero secrets or private emails in repository or client-side code
 * - Server-enforced Cloudflare Turnstile verification (when configured)
 * - Cryptographic HMAC-SHA256 challenge token + single-use nonce (anti-replay / anti-script)
 * - Strict Origin & Sec-Fetch-Site enforcement
 * - Per-IP sliding-window rate limiting (KV + Cache API + memory fallback)
 * - Strict schema validation, whitelist checks, CRLF header-injection stripping, and HTML escaping
 */

export interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface EnquiryEnv {
  EMAIL_PROVIDER?: string;
  RESEND_API_KEY?: string;
  BREVO_API_KEY?: string;
  ENQUIRY_FROM_EMAIL?: string;
  ENQUIRY_TO_EMAIL?: string;
  ALLOWED_ORIGINS?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  FORM_SIGNING_SECRET?: string;
  RATE_LIMIT_KV?: KVNamespaceLike;
}

export interface PagesContext {
  request: Request;
  env: EnquiryEnv;
}

interface EnquiryPayload {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  serviceRequired: string;
  enquiryMessage: string;
  companyWebsite?: string;
  turnstileToken?: string;
  challengeToken?: string;
}

interface ValidationResult {
  valid: boolean;
  fieldErrors: Record<string, string>;
  sanitized?: {
    fullName: string;
    phoneNumber: string;
    emailAddress: string;
    serviceRequired: string;
    enquiryMessage: string;
  };
}

interface EmailDispatchPayload {
  to: string[];
  from: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}

const MAX_BODY_BYTES = 8192;
const RATE_LIMIT_WINDOW_SECONDS = 15 * 60; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const CHALLENGE_MIN_AGE_MS = 1500;
const CHALLENGE_MAX_AGE_MS = 2 * 60 * 60 * 1000; // 2 hours

const ALLOWED_SERVICES = new Set<string>([
  'Residential Split / Inverter AC',
  'Residential Villa Multi-Split / Concealed',
  'Commercial VRF / VRV System',
  'Commercial Ducted / Cassette Units',
  'AC Installation & Precision Piping',
  'Annual Maintenance Contract (AMC)',
  'Emergency Repair / Servicing',
  'Other Consultation',
]);

// Per-isolate fallback stores when KV/Cache API are unavailable (e.g., local tests)
const memoryRateLimits = new Map<string, { count: number; resetAt: number }>();
const memoryUsedNonces = new Map<string, number>();

const COMMON_SECURITY_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=UTF-8',
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsOrigin: string | null = null,
  extraHeaders: Record<string, string> = {}
): Response {
  const headers: Record<string, string> = {
    ...COMMON_SECURITY_HEADERS,
    ...extraHeaders,
  };
  if (corsOrigin) {
    headers['Access-Control-Allow-Origin'] = corsOrigin;
    headers['Vary'] = 'Origin';
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function stripControlChars(input: string, allowNewlines = false): string {
  const pattern = allowNewlines
    ? /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g
    : /[\r\n\x00-\x1F\x7F]/g;
  return input.replace(pattern, '').trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseAllowedPatterns(env: EnquiryEnv, requestOrigin: string): string[] {
  const raw = (env.ALLOWED_ORIGINS || '').trim();
  if (!raw) {
    return [requestOrigin];
  }
  return raw
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

function matchesOriginPattern(origin: string, pattern: string): boolean {
  if (origin === pattern) return true;
  if (pattern.includes('*')) {
    const escaped = pattern
      .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, '[a-zA-Z0-9-]+');
    return new RegExp(`^${escaped}$`).test(origin);
  }
  return false;
}

function extractRequestOrigin(request: Request): string | null {
  const originHeader = request.headers.get('origin');
  if (originHeader && originHeader !== 'null') {
    return originHeader.replace(/\/+$/, '');
  }
  const refererHeader = request.headers.get('referer');
  if (refererHeader) {
    try {
      return new URL(refererHeader).origin;
    } catch {
      return null;
    }
  }
  return null;
}

function verifyAllowedOrigin(
  request: Request,
  env: EnquiryEnv,
  requireOriginHeader: boolean
): { allowed: boolean; corsOrigin: string | null } {
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  if (secFetchSite === 'cross-site') {
    return { allowed: false, corsOrigin: null };
  }

  const requestUrlOrigin = new URL(request.url).origin;
  const patterns = parseAllowedPatterns(env, requestUrlOrigin);
  const callerOrigin = extractRequestOrigin(request);

  if (!callerOrigin) {
    if (requireOriginHeader) {
      return { allowed: false, corsOrigin: null };
    }
    return { allowed: true, corsOrigin: null };
  }

  const isAllowed = patterns.some((pattern) => matchesOriginPattern(callerOrigin, pattern));
  return {
    allowed: isAllowed,
    corsOrigin: isAllowed ? callerOrigin : null,
  };
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return stripControlChars(cfIp);
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return stripControlChars(xff.split(',')[0]);
  return 'unknown';
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

async function signHmac(message: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sigBuffer));
}

async function createChallengeToken(secret: string, now = Date.now()): Promise<string> {
  const randomBytes = new Uint8Array(12);
  crypto.getRandomValues(randomBytes);
  const nonce = toBase64Url(randomBytes);
  const payload = `${now}.${nonce}`;
  const signature = await signHmac(payload, secret);
  return `${payload}.${signature}`;
}

async function isNonceUsed(nonceKey: string, env: EnquiryEnv): Promise<boolean> {
  if (env.RATE_LIMIT_KV) {
    const existing = await env.RATE_LIMIT_KV.get(nonceKey);
    if (existing) return true;
    await env.RATE_LIMIT_KV.put(nonceKey, '1', {
      expirationTtl: Math.ceil(CHALLENGE_MAX_AGE_MS / 1000),
    });
    return false;
  }

  const now = Date.now();
  memoryUsedNonces.forEach((exp, k) => {
    if (exp <= now) memoryUsedNonces.delete(k);
  });
  if (memoryUsedNonces.has(nonceKey)) return true;
  memoryUsedNonces.set(nonceKey, now + CHALLENGE_MAX_AGE_MS);
  return false;
}

async function verifyChallengeToken(
  token: string,
  secret: string,
  env: EnquiryEnv,
  now = Date.now()
): Promise<{ valid: boolean; reason?: string }> {
  const parts = token.split('.');
  if (parts.length !== 3) return { valid: false, reason: 'Invalid security token.' };

  const [tsStr, nonce, providedSig] = parts;
  const issuedAt = Number(tsStr);
  if (!Number.isFinite(issuedAt) || !nonce || !providedSig) {
    return { valid: false, reason: 'Malformed security token.' };
  }

  const expectedSig = await signHmac(`${tsStr}.${nonce}`, secret);
  if (!timingSafeEqual(providedSig, expectedSig)) {
    return { valid: false, reason: 'Security token signature mismatch.' };
  }

  const age = now - issuedAt;
  if (age < CHALLENGE_MIN_AGE_MS) {
    return { valid: false, reason: 'Form submitted too quickly. Please wait a moment and try again.' };
  }
  if (age > CHALLENGE_MAX_AGE_MS) {
    return { valid: false, reason: 'Session expired. Please reload the page and try again.' };
  }

  const reused = await isNonceUsed(`nonce:${nonce}`, env);
  if (reused) {
    return { valid: false, reason: 'This submission token has already been used. Please refresh and try again.' };
  }

  return { valid: true };
}

async function checkRateLimit(
  ip: string,
  env: EnquiryEnv,
  now = Date.now()
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const key = `rl:enquiry:${ip}`;

  if (env.RATE_LIMIT_KV) {
    const raw = await env.RATE_LIMIT_KV.get(key);
    let record: { count: number; resetAt: number } = raw
      ? JSON.parse(raw)
      : { count: 0, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };

    if (record.resetAt <= now) {
      record = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };
    }

    if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
      };
    }

    record.count += 1;
    const ttl = Math.max(60, Math.ceil((record.resetAt - now) / 1000));
    await env.RATE_LIMIT_KV.put(key, JSON.stringify(record), { expirationTtl: ttl });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  // Fallback to Cloudflare Cache API when available at edge, else in-memory map
  try {
    const cacheStorage = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    const cache = cacheStorage?.default;
    if (cache) {
      const cacheUrl = new URL(`https://rate-limit.internal/${encodeURIComponent(key)}`);
      const cached = await cache.match(cacheUrl);
      let record = cached
        ? ((await cached.json()) as { count: number; resetAt: number })
        : { count: 0, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };

      if (record.resetAt <= now) {
        record = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };
      }

      if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
        };
      }

      record.count += 1;
      const ttl = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
      await cache.put(
        cacheUrl,
        new Response(JSON.stringify(record), {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': `public, max-age=${ttl}`,
          },
        })
      );
      return { allowed: true, retryAfterSeconds: 0 };
    }
  } catch {
    // Fall through to in-memory limiter if Cache API throws outside edge runtime
  }

  memoryRateLimits.forEach((rec, k) => {
    if (rec.resetAt <= now) memoryRateLimits.delete(k);
  });

  let record = memoryRateLimits.get(key);
  if (!record || record.resetAt <= now) {
    record = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
    };
  }

  record.count += 1;
  memoryRateLimits.set(key, record);
  return { allowed: true, retryAfterSeconds: 0 };
}

async function verifyTurnstile(
  token: string,
  secretKey: string,
  clientIp: string,
  expectedHostname: string
): Promise<boolean> {
  if (!token || token.length > 2048) return false;

  const formData = new URLSearchParams();
  formData.append('secret', secretKey);
  formData.append('response', token);
  if (clientIp && clientIp !== 'unknown') {
    formData.append('remoteip', clientIp);
  }

  const verifyResp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formData.toString(),
  });

  if (!verifyResp.ok) return false;
  const result = (await verifyResp.json()) as { success?: boolean; hostname?: string };
  if (!result.success) return false;

  // Enforce hostname match when Turnstile reports it (blocks stolen tokens from other domains)
  if (result.hostname && expectedHostname && result.hostname !== expectedHostname) {
    return false;
  }

  return true;
}

function validateEnquiryPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, fieldErrors: { form: 'Invalid submission format.' } };
  }

  const body = raw as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const fullName =
    typeof body.fullName === 'string' ? stripControlChars(body.fullName).replace(/\s+/g, ' ') : '';
  if (fullName.length < 2 || fullName.length > 100) {
    fieldErrors.fullName = 'Please provide your full name (2 to 100 characters).';
  }

  const rawPhone =
    typeof body.phoneNumber === 'string' ? stripControlChars(body.phoneNumber) : '';
  const phoneDigits = rawPhone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15 || rawPhone.length > 24) {
    fieldErrors.phoneNumber = 'Please enter a valid 10-digit mobile number.';
  }

  const emailAddress =
    typeof body.emailAddress === 'string' ? stripControlChars(body.emailAddress) : '';
  const emailRegex = /^[^\s@<>()[\]\\,;:\"]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (emailAddress.length < 5 || emailAddress.length > 254 || !emailRegex.test(emailAddress)) {
    fieldErrors.emailAddress = 'Please provide a valid email address.';
  }

  const serviceRequired =
    typeof body.serviceRequired === 'string' ? stripControlChars(body.serviceRequired) : '';
  if (!ALLOWED_SERVICES.has(serviceRequired)) {
    fieldErrors.serviceRequired = 'Please choose a valid cooling service from the list.';
  }

  const enquiryMessage =
    typeof body.enquiryMessage === 'string'
      ? stripControlChars(body.enquiryMessage, true)
      : '';
  if (enquiryMessage.length < 6 || enquiryMessage.length > 2000) {
    fieldErrors.enquiryMessage =
      'Please describe your requirements (6 to 2000 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    fieldErrors: {},
    sanitized: {
      fullName,
      phoneNumber: rawPhone,
      emailAddress,
      serviceRequired,
      enquiryMessage,
    },
  };
}

function buildEnquiryEmail(
  data: NonNullable<ValidationResult['sanitized']>,
  env: EnquiryEnv,
  submittedAtIso: string
): EmailDispatchPayload {
  const from = stripControlChars(env.ENQUIRY_FROM_EMAIL || '');
  const toList = (env.ENQUIRY_TO_EMAIL || '')
    .split(',')
    .map((addr) => stripControlChars(addr))
    .filter(Boolean);

  const safeSubjectName = stripControlChars(data.fullName).slice(0, 60);
  const safeSubjectService = stripControlChars(data.serviceRequired).slice(0, 60);
  const subject = `[AirTech Enquiry] ${safeSubjectService} — ${safeSubjectName}`;

  const escapedName = escapeHtml(data.fullName);
  const escapedPhone = escapeHtml(data.phoneNumber);
  const escapedEmail = escapeHtml(data.emailAddress);
  const escapedService = escapeHtml(data.serviceRequired);
  const escapedMessage = escapeHtml(data.enquiryMessage).replace(/\r?\n/g, '<br />');

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; color: #1b2428; max-width: 620px; margin: 0 auto; border: 1px solid #e2ecec; border-radius: 12px; overflow: hidden;">
      <div style="background: #147F86; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px; font-weight: 700;">New Website Consultation Request</h2>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Submitted via AirTech Corporate Website</p>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #546e7a; width: 140px; font-weight: 600;">Full Name</td>
            <td style="padding: 8px 0; color: #1b2428; font-weight: 600;">${escapedName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #546e7a; font-weight: 600;">Phone Number</td>
            <td style="padding: 8px 0; color: #1b2428;">${escapedPhone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #546e7a; font-weight: 600;">Email Address</td>
            <td style="padding: 8px 0; color: #1b2428;">${escapedEmail}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #546e7a; font-weight: 600;">Service Required</td>
            <td style="padding: 8px 0; color: #147F86; font-weight: 700;">${escapedService}</td>
          </tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #f3f7f7; border-left: 4px solid #1BADB4; border-radius: 6px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #546e7a; font-weight: 700; margin-bottom: 6px;">Project Requirements</div>
          <div style="font-size: 14px; line-height: 1.6; color: #263238;">${escapedMessage}</div>
        </div>
        <p style="margin: 20px 0 0; font-size: 12px; color: #546e7a;">
          Received at ${escapeHtml(submittedAtIso)} UTC. Reply directly to this email to respond to the customer.
        </p>
      </div>
    </div>
  `.trim();

  const text = [
    'New Website Consultation Request',
    '================================',
    `Full Name:        ${data.fullName}`,
    `Phone Number:     ${data.phoneNumber}`,
    `Email Address:    ${data.emailAddress}`,
    `Service Required: ${data.serviceRequired}`,
    '',
    'Project Requirements:',
    data.enquiryMessage,
    '',
    `Received at ${submittedAtIso} UTC`,
  ].join('\n');

  return {
    to: toList,
    from,
    replyTo: data.emailAddress,
    subject,
    html,
    text,
  };
}

function parseDisplayAndEmail(address: string): { name?: string; email: string } {
  const match = address.match(/^(.+?)\s*<([^<>]+)>$/);
  if (match) {
    return { name: match[1].trim().replace(/^"|"$/g, ''), email: match[2].trim() };
  }
  return { email: address.trim() };
}

async function dispatchEmail(email: EmailDispatchPayload, env: EnquiryEnv): Promise<boolean> {
  const provider = (env.EMAIL_PROVIDER || (env.BREVO_API_KEY && !env.RESEND_API_KEY ? 'brevo' : 'resend'))
    .toLowerCase()
    .trim();

  if (!email.from || email.to.length === 0) {
    return false;
  }

  if (provider === 'brevo') {
    if (!env.BREVO_API_KEY) return false;
    const sender = parseDisplayAndEmail(email.from);
    const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'api-key': env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender,
        to: email.to.map((addr) => parseDisplayAndEmail(addr)),
        replyTo: { email: email.replyTo },
        subject: email.subject,
        htmlContent: email.html,
        textContent: email.text,
      }),
    });
    return resp.ok;
  }

  // Default: Resend HTTPS API
  if (!env.RESEND_API_KEY) return false;
  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: email.from,
      to: email.to,
      reply_to: email.replyTo,
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
  });
  return resp.ok;
}

export async function handleEnquiryGet(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const originCheck = verifyAllowedOrigin(request, env, false);
  if (!originCheck.allowed) {
    return jsonResponse({ ok: false, error: 'Forbidden origin.' }, 403);
  }

  const challengeToken = env.FORM_SIGNING_SECRET
    ? await createChallengeToken(env.FORM_SIGNING_SECRET)
    : null;

  return jsonResponse(
    {
      ok: true,
      turnstileSiteKey: env.TURNSTILE_SITE_KEY || null,
      challengeToken,
    },
    200,
    originCheck.corsOrigin
  );
}

export async function handleEnquiryOptions(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const originCheck = verifyAllowedOrigin(request, env, true);
  if (!originCheck.allowed || !originCheck.corsOrigin) {
    return jsonResponse({ ok: false, error: 'Forbidden origin.' }, 403);
  }

  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': originCheck.corsOrigin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    },
  });
}

export async function handleEnquiryPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  // 1. Strict Origin / Cross-Site verification
  const originCheck = verifyAllowedOrigin(request, env, true);
  if (!originCheck.allowed) {
    return jsonResponse(
      { ok: false, error: 'Request origin is not authorized.' },
      403
    );
  }

  // 2. Enforce JSON Content-Type
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return jsonResponse(
      { ok: false, error: 'Unsupported request content type.' },
      415,
      originCheck.corsOrigin
    );
  }

  // 3. Per-IP Rate Limiting
  const clientIp = getClientIp(request);
  const rateCheck = await checkRateLimit(clientIp, env);
  if (!rateCheck.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: 'Too many requests from your connection. Please wait a few minutes or call us directly.',
      },
      429,
      originCheck.corsOrigin,
      { 'Retry-After': String(rateCheck.retryAfterSeconds) }
    );
  }

  // 4. Bounded Body Read & Parse
  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return jsonResponse(
      { ok: false, error: 'Submission size exceeds the allowed limit.' },
      413,
      originCheck.corsOrigin
    );
  }

  let parsedBody: EnquiryPayload;
  try {
    parsedBody = JSON.parse(rawBody) as EnquiryPayload;
  } catch {
    return jsonResponse(
      { ok: false, error: 'Invalid request payload.' },
      400,
      originCheck.corsOrigin
    );
  }

  // 5. Honeypot trap check
  if (
    parsedBody &&
    typeof parsedBody.companyWebsite === 'string' &&
    parsedBody.companyWebsite.trim().length > 0
  ) {
    return jsonResponse(
      { ok: false, error: 'Submission rejected by spam protection.' },
      400,
      originCheck.corsOrigin
    );
  }

  // 6. Server-side cryptographic challenge check (when FORM_SIGNING_SECRET is configured)
  if (env.FORM_SIGNING_SECRET) {
    const challengeToken =
      typeof parsedBody?.challengeToken === 'string' ? parsedBody.challengeToken : '';
    const tokenResult = await verifyChallengeToken(challengeToken, env.FORM_SIGNING_SECRET, env);
    if (!tokenResult.valid) {
      return jsonResponse(
        { ok: false, error: tokenResult.reason || 'Security verification failed.' },
        403,
        originCheck.corsOrigin
      );
    }
  }

  // 7. Server-side Cloudflare Turnstile verification (when TURNSTILE_SECRET_KEY is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const turnstileToken =
      typeof parsedBody?.turnstileToken === 'string' ? parsedBody.turnstileToken : '';
    const requestHostname = new URL(request.url).hostname;
    const turnstileValid = await verifyTurnstile(
      turnstileToken,
      env.TURNSTILE_SECRET_KEY,
      clientIp,
      requestHostname
    );
    if (!turnstileValid) {
      return jsonResponse(
        {
          ok: false,
          error: 'Human verification failed. Please complete the check and submit again.',
        },
        403,
        originCheck.corsOrigin
      );
    }
  }

  // 8. Strict field validation & sanitization
  const validation = validateEnquiryPayload(parsedBody);
  if (!validation.valid || !validation.sanitized) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors,
      },
      400,
      originCheck.corsOrigin
    );
  }

  // 9. Build & dispatch email using server-only secrets (never exposed to browser)
  const emailPayload = buildEnquiryEmail(
    validation.sanitized,
    env,
    new Date().toISOString()
  );

  try {
    const sent = await dispatchEmail(emailPayload, env);
    if (!sent) {
      return jsonResponse(
        {
          ok: false,
          error: 'Sorry, we are facing a temporary issue with the email service on this page. Please call or WhatsApp us directly.',
        },
        503,
        originCheck.corsOrigin
      );
    }
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: 'Sorry, we are facing a temporary issue with the email service on this page. Please call or WhatsApp us directly.',
      },
      502,
      originCheck.corsOrigin
    );
  }

  return jsonResponse(
    {
      ok: true,
      message: 'Your consultation request has been sent to our engineering desk.',
    },
    200,
    originCheck.corsOrigin
  );
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const method = context.request.method.toUpperCase();
  if (method === 'GET') return handleEnquiryGet(context);
  if (method === 'POST') return handleEnquiryPost(context);
  if (method === 'OPTIONS') return handleEnquiryOptions(context);

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405, null, {
    Allow: 'GET, POST, OPTIONS',
  });
}
