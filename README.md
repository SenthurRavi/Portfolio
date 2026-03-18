# Senthur Ravi Portfolio

Modern, responsive personal portfolio built with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Resend (contact form email delivery)

## Features

- Premium dark-theme UI with smooth section transitions
- Fully responsive, mobile-first layout
- Hero, About, Experience timeline, Projects, Skills, Contact, Footer
- Reusable component architecture
- Input validation using `zod`
- SEO metadata configured in `app/layout.tsx`

## Folder Structure

```text
app/
components/
sections/
lib/
styles/
public/
```

## Run Locally

1. Install Node.js 20+ from [nodejs.org](https://nodejs.org).
2. Open terminal in this folder.
3. Install dependencies:

```bash
npm install
```

4. Copy env file and add your values:

```bash
cp .env.example .env.local
```

5. Start development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Resend Setup (Free Tier)

1. Create account: [https://resend.com](https://resend.com)
2. Generate API key and add to `RESEND_API_KEY`.
3. Set `CONTACT_TO_EMAIL` to your inbox.
4. For production, verify your sending domain and update `CONTACT_FROM_EMAIL`.

If `RESEND_API_KEY` is missing, the API route still validates form input and returns a success message for local testing.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import repo into [Vercel](https://vercel.com).
3. Add environment variables in Vercel Project Settings:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
4. Deploy.

After deploy, update:
- `metadataBase` in `app/layout.tsx`
- Social links in `lib/portfolio-data.ts`
- GitHub project URLs in `lib/portfolio-data.ts`
