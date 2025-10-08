# SaaS Email Client

A minimalistic, AI-powered email client built with Next.js 14.

## Features

- User authentication with Clerk
- Email management with Aurinko API integration
- AI-powered chat functionality
- Subscription management with Stripe
- PostgreSQL database with Prisma ORM
- Serverless deployment ready

## Technologies Used

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Clerk (Authentication)
- Prisma ORM
- PostgreSQL (NeonDB)
- Stripe (Payments)
- Aurinko API (Email Integration)
- OpenAI (AI Features)

## Getting Started

1. Clone the repository
2. Install dependencies with `npm install`
3. Set up environment variables in `.env`
4. Run the development server with `npm run dev`

## Environment Variables

Create a `.env` file with the following variables:

```
# Database
DATABASE_URL="your_neon_db_url"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_nextauth_secret"

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"
CLERK_WEBHOOK_SECRET="your_clerk_webhook_secret"

# Aurinko API
AURINKO_CLIENT_ID="your_aurinko_client_id"
NEXT_PUBLIC_AURINKO_CLIENT_ID="your_aurinko_client_id"
AURINKO_CLIENT_SECRET="your_aurinko_client_secret"
AURINKO_SIGNING_SECRET="your_aurinko_signing_secret"
AURINKO_REDIRECT_URI="http://localhost:3000/api/aurinko/callback"

# OpenAI
OPENAI_API_KEY="your_openai_api_key"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="your_stripe_publishable_key"
STRIPE_SECRET_KEY="your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="your_stripe_webhook_secret"
STRIPE_PRICE_ID="your_stripe_price_id"
```

## Deployment

This application is ready for deployment to Vercel. Make sure to set up all the environment variables in your Vercel project settings.

### Vercel Deployment Steps

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Configure the environment variables in Vercel:
   - Make sure to set `NEXTAUTH_URL` and `NEXT_PUBLIC_URL` to your Vercel deployment URL
   - Set all the Clerk environment variables
   - Set all the database and API keys

### Fixing Clerk "Invalid Host" Error

If you encounter the "Invalid host" error from Clerk after deployment:

1. Go to your Clerk dashboard
2. Navigate to "Settings" > "Domains"
3. Add your Vercel deployment URL to the list of allowed domains
4. Make sure both the root domain and any subdomains are included

For example, if your Vercel URL is `https://your-app.vercel.app`, add:
- `your-app.vercel.app` to the allowed domains list

This will resolve the "Invalid host" error and allow Clerk to work properly on your deployed application.