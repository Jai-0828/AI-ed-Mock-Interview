# Mock Interview App

Mock Interview App is a Next.js application for career preparation. It combines mock interviews, resume review, AI cover-letter drafting, and industry insights in one workspace so a user can move from onboarding to practice without switching tools.

## What This Project Does

- Authenticates users with Clerk and protects private routes.
- Guides users through onboarding so the app can tailor the experience to their industry.
- Shows a dashboard with salary ranges, industry trends, recommended skills, and market outlook data.
- Provides a resume workspace for drafting and improving resume content.
- Provides a mock interview workspace with role, seniority, and question-focus controls.
- Includes an AI cover-letter builder UI that is ready to connect to generation and persistence.

## Tech Stack

- Next.js 15 App Router
- React 19
- Tailwind CSS and shadcn/ui-style components
- Clerk for authentication and route protection
- Prisma with PostgreSQL for persistence
- Google Generative AI for AI-powered features
- Inngest for background/event-driven workflows
- Recharts for dashboard charts

## Main Routes

- `/` - public landing page and product overview
- `/sign-in` and `/sign-up` - Clerk authentication screens
- `/onboarding` - collects user context before dashboard access
- `/dashboard` - industry insights and salary analytics
- `/resume` - resume editing workspace
- `/interview` - mock interview setup page
- `/interview/mock` - focused practice question flow
- `/ai-cover-letter` - cover letter drafting workspace

## Project Structure

- `app/` - Next.js routes and layouts
- `actions/` - server actions for user and dashboard data
- `components/` - reusable UI and page sections
- `data/` - landing-page content and industry copy
- `lib/` - Prisma client, auth helpers, and Inngest setup
- `prisma/` - schema and migration files
- `public/` - static assets

## Getting Started

1. Install dependencies.

```bash
npm install
```

2. Create a `.env.local` file with the required environment variables.

```bash
DATABASE_URL="your-postgres-connection-string"
GOOGLE_API_KEY="your-gemini-api-key"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-publishable-key"
CLERK_SECRET_KEY="your-clerk-secret-key"
```

3. Apply the Prisma schema to your database if needed.

```bash
npx prisma migrate dev
```

4. Start the development server.

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - start the local development server with Turbopack
- `npm run build` - create a production build
- `npm run start` - run the production server
- `npm run lint` - run the project linter

## Data Model

The Prisma schema stores:

- user profiles linked to Clerk accounts
- onboarding and industry data
- assessments and interview feedback
- resume drafts
- cover-letter drafts
- industry insight records with salary and trend data

## Notes

- Private routes are guarded in `middleware.js`.
- The dashboard redirects users to onboarding until their profile is complete.
- Some screens are already wired as product flows, while others are intentionally UI-first and ready for deeper AI or database integration.

## Next Step

After setup, sign in, complete onboarding, and open the dashboard to see the industry-specific insights that drive the rest of the app.
