# Netlify Deployment Guide

This React + TypeScript + Next.js application is configured for server-rendered deployment on Netlify.

## Quick Start

1. **Connect your repository** to Netlify
2. **Set environment variables** (see below)
3. **Deploy** - Netlify will automatically build and deploy your site

## Environment Variables

You **must** set these environment variables in your Netlify site settings:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### How to set environment variables:
1. Go to your Netlify dashboard
2. Select your site
3. Go to "Site settings" → "Environment variables"
4. Add each variable with its corresponding value

### Getting your Supabase credentials:
1. Go to your [Supabase dashboard](https://app.supabase.com/)
2. Select your project
3. Go to Settings → API
4. Copy:
   - **URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## Contact and Auth Email Delivery

The public Contact page uses the Supabase `contact-message` Edge Function to
send messages through Gmail SMTP. Supabase Auth uses the same Gmail account for
signup confirmations, password resets, magic links, and invitations.

Configure Supabase Auth Custom SMTP with:

```text
SMTP host: smtp.gmail.com
SMTP port: 465
SMTP username and sender: icarecenter.media@gmail.com
SMTP password: the Gmail App Password
```

Set the contact function secrets in Supabase, not Netlify and not any `NEXT_PUBLIC_`
frontend environment variable:

```text
GMAIL_SMTP_USERNAME=icarecenter.media@gmail.com
GMAIL_SMTP_APP_PASSWORD=the Gmail App Password
CONTACT_RECIPIENT_EMAIL=icarecenter.media@gmail.com
```

Deploy the function and database migration with:

```bash
supabase functions deploy contact-message
supabase db push
```

After deployment, test one signup confirmation, one password reset, and one
Contact form submission. The App Password must never be committed to the
repository, browser bundle, Netlify frontend variables, or logs.

## Build Configuration

The existing Netlify deployment uses Node `>=22.23.4 <23` and `npm run build` with:

- **Runtime floor**: Node 22.23.4, the patched Node 22 release for the October 2026 Node.js security advisory

- **Publish directory**: `.next`
- **SSR runtime**: Next.js App Router catch-all route at `src/app/[[...slug]]/page.tsx`
- **SSR verification**: `npm run test:ssr` and `npm run test:ssr:production`

The runtime floor is pinned consistently in the frontend package engine metadata,
`.nvmrc`, CI workflow, Netlify configuration, and both Docker stages. npm
engine enforcement prevents dependency installation under an affected or
unsupported Node release.

The repository-level `netlify.toml` configures Netlify to build `icarecenter-frontend/`,
publish `.next`, apply baseline security headers, and bundle Next.js SSR through
`@netlify/plugin-nextjs`.

## Features Included

✅ **Server-rendered routing** with the Next.js App Router
✅ **Security headers** for production  
✅ **Optimized caching** for static assets  
✅ **TypeScript compilation** during build  
✅ **Environment variables** for Supabase integration  

## Automatic Deployments

GitHub Actions orchestrates separate CI pipelines (`CI - Quality & Ultracite`,
`CI - Edge & Architecture`, and `CI - SSR, E2E & Build`) on every pull request
and push to `development` or `master`. On `master`, the `CD - Netlify Production`
pipeline deploys to Netlify only when the `CI` workflow completes successfully.
See [CI-CD.md](./CI-CD.md) for required secrets and Netlify build-gating setup.

## Local Development

To run locally:

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd icarewebsitenew
   ```

2. **Install frontend dependencies**
   ```bash
   cd icarecenter-frontend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## Build Locally (Optional)

To test the production build locally:

```bash
npm run build
npm run start
```

## Troubleshooting

### Build fails?
- Check that all environment variables are set correctly
- Ensure your Supabase project is active
- Check the Netlify build logs for specific errors

### 404 errors after deployment?
- Verify Netlify uses `icarecenter-frontend` as its base directory and reads `icarecenter-frontend/netlify.toml`
- Confirm the Next.js build completes and the `.next` publish directory is present

### Environment variables not working?
- Ensure variables start with the `NEXT_PUBLIC_` prefix
- Check they are set in Netlify site settings, not just your local `.env` file

## Support

For deployment issues:
- Check [Netlify documentation](https://docs.netlify.com/)
- Review the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying)

For Supabase integration:
- Check [Supabase documentation](https://supabase.com/docs)
