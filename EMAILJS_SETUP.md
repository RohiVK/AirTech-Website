# EmailJS Setup & Security Checklist

The consultation form sends emails directly via EmailJS (`https://api.emailjs.com/api/v1.0/email/send`) using build-time environment variables so **no keys, passwords, or private emails are stored in the repository**.

---

## 1. Create Your EmailJS Service & Template (`emailjs.com`)
1. Go to **Email Services → Add New Service** → connect Gmail (or your mail provider). Note your **Service ID**.
2. Go to **Email Templates → Create New Template**.
   - **Important Security Setting:** Set **To Email** directly inside the EmailJS Dashboard (do **not** use `{{to_email}}` from the form).
   - Set **Reply To** to `{{reply_to}}`.
   - Use these template variables in your email body:
     - `{{from_name}}`
     - `{{phone_number}}`
     - `{{from_email}}`
     - `{{service_required}}`
     - `{{message}}`
   - Note your **Template ID**.
3. Go to **Account → General** and copy your **Public Key**.

---

## 2. Enable Anti-Bypass Protections in EmailJS (Recommended)
1. **Lock Origin Domains:** EmailJS Dashboard → **Account → Security → Allowed Origins** → add your live domain (e.g. `https://yourdomain.com`).
2. **Enable reCAPTCHA v2:** Open your **Email Template → Settings** → check **Enable reCAPTCHA V2 verification** and paste your Google reCAPTCHA v2 **Secret Key** (keep the secret key in EmailJS, and put only the **Site Key** into `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`).
3. **Restrict API Keys:** Keep **Allow EmailJS API for non-browser applications** disabled under Account Security.

---

## 3. Configure Environment Variables (Never Commit Real Values)
- **For local testing:** Copy `.env.example` to `.env.local` (gitignored) and fill in the values.
- **For GitHub Pages / CI builds:** Add `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, and (optional) `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` under **GitHub Repository → Settings → Secrets and variables → Actions**.
- **For GoDaddy static upload:** Run `npm run build` locally with `.env.local` populated, then upload the contents of the generated `out/` folder to `public_html/`.
