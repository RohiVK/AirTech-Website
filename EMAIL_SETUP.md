# Secure Email Service Setup Guide (₹0/month, Commercial-Safe)

This website sends consultation form submissions through a **Cloudflare Pages Function** (`functions/api/enquiry.ts` → `/api/enquiry`).

## Security Guarantees
- **Zero Repo Exposure:** `.env*` and `.dev.vars` are blocked by `.gitignore`. No API keys, passwords, or private emails exist in source code.
- **Zero Website/Browser Exposure:** Browser JavaScript never receives your email provider API key, private destination email, or verification secret. All sensitive fields live strictly inside Cloudflare's encrypted server environment variables.
- **Anti-Bypass Protection:** Enforces strict Origin/`Sec-Fetch-Site` checks, server-side Cloudflare Turnstile CAPTCHA verification, single-use HMAC challenge tokens (preventing automated replay/instant bot scripts), honeypot filtering, per-IP rate limiting, strict service whitelist checks, and HTML/header-injection sanitization.

---

## Step 1: Host on Cloudflare Pages & Connect Your GoDaddy Domain (Free)
1. Create a free **Cloudflare** account and go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select this GitHub repository and branch (`nextjs`), with:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Under **Custom Domains**, add your GoDaddy domain (e.g. `yourdomain.com` and `www.yourdomain.com`).
4. In **GoDaddy DNS Settings**, follow Cloudflare's DNS instructions (either switch nameservers to Cloudflare or point `CNAME` / `A` records to Cloudflare Pages). Domain ownership remains at GoDaddy.

---

## Step 2: Create a Free Email Sender Account (Choose One)
- **Resend (Recommended — 3,000 emails/month free):**
  1. Sign up at Resend and verify your GoDaddy domain DNS records (DKIM/SPF).
  2. Create an API key (`RESEND_API_KEY`).
- **Brevo (Alternative — 300 emails/day free):**
  1. Sign up at Brevo, verify your sender email/domain, and generate an API v3 key (`BREVO_API_KEY`).

---

## Step 3: Enable Cloudflare Turnstile Anti-Bot Protection (Free)
1. In Cloudflare Dashboard, open **Turnstile → Add Widget**.
2. Add your domain hostname (e.g. `yourdomain.com`, `www.yourdomain.com`).
3. Copy both the **Site Key** and **Secret Key**.

---

## Step 4: Add Encrypted Environment Variables in Cloudflare Pages
Go to **Cloudflare Pages → Settings → Environment Variables** (add to **Production** and mark secrets as **Encrypted**):

| Variable | Example / Description | Type |
| :--- | :--- | :--- |
| `EMAIL_PROVIDER` | `resend` *(or `brevo`)* | Plaintext |
| `RESEND_API_KEY` | Your Resend API key *(or `BREVO_API_KEY`)* | **Secret (Encrypted)** |
| `ENQUIRY_FROM_EMAIL` | `AirTech Website <enquiries@yourdomain.com>` | Plaintext |
| `ENQUIRY_TO_EMAIL` | Your private receiving inbox email | **Secret (Encrypted)** |
| `ALLOWED_ORIGINS` | `https://yourdomain.com,https://www.yourdomain.com` | Plaintext |
| `FORM_SIGNING_SECRET` | Random 32+ character string | **Secret (Encrypted)** |
| `TURNSTILE_SITE_KEY` | Cloudflare Turnstile Site Key | Plaintext |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile Secret Key | **Secret (Encrypted)** |

*(Optional for global edge persistence of rate limits & single-use tokens)*: Create a Cloudflare **KV Namespace** and bind it under **Settings → Functions → KV namespace bindings** as `RATE_LIMIT_KV`.

Redeploy once after saving environment variables so the live `/api/enquiry` endpoint picks them up.
