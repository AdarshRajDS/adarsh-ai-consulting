# Adarsh Raj — AI Consulting Website

A premium, conversion-focused consulting website for practical AI enablement, maturity assessment, and implementation services.

Built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Features

- Full consulting landing page with services, case studies, approach, FAQ, and about sections
- **AI Maturity Assessment** form with scoring and stage classification
- **Consultation request** and **checklist download** lead forms
- **Email verification** with MX record validation and disposable domain blocking
- **Cloudflare Turnstile CAPTCHA** (with dev fallback when keys are not set)
- **Honeypot** spam protection on all forms
- Lead submission via `/api/lead-submit` → forwards to Langdock webhook
- Thank-you page with preliminary maturity score display
- Privacy policy and Impressum pages (EU/Germany compliance placeholders)

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
LANGDOCK_LEAD_WEBHOOK_URL=https://your-langdock-webhook-url
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_site_key
TURNSTILE_SECRET_KEY=your_secret_key
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without Turnstile keys, a development math CAPTCHA is used automatically.

### Production Build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings:
   - `LANGDOCK_LEAD_WEBHOOK_URL`
   - `NEXT_PUBLIC_SITE_URL` (your production domain)
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - `TURNSTILE_SECRET_KEY`
4. Deploy

## Lead Payload

All forms submit to `POST /api/lead-submit`, which forwards JSON to the Langdock webhook:

```json
{
  "source": "ai-consulting-website",
  "lead_type": "ai_maturity_assessment",
  "submitted_at": "ISO timestamp",
  "full_name": "",
  "email": "",
  "consultation_topic": "",
  "maturity_score": 0,
  "maturity_stage": "",
  ...
}
```

Lead types: `ai_maturity_assessment`, `consultation_request`, `checklist`

The website **only collects and submits** lead data. HubSpot records, emails, and Google Meet scheduling are handled separately by Langdock.

## CAPTCHA Setup (Cloudflare Turnstile)

1. Go to [Cloudflare Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile)
2. Create a widget for your domain
3. Add the site key and secret key to your environment variables

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── lead-submit/route.ts
│   │   └── verify-email/route.ts
│   ├── thank-you/page.tsx
│   ├── privacy/page.tsx
│   ├── impressum/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AssessmentForm.tsx
│   ├── Captcha.tsx
│   ├── EmailInput.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── ...
└── lib/
    ├── schemas.ts
    ├── maturity.ts
    ├── email-verifier.ts
    └── captcha.ts
```

## License

Private — All rights reserved.
