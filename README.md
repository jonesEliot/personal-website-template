This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

You need [Node.js](https://nodejs.org) and [Docker](https://www.docker.com/products/docker-desktop/).

1. Install the packages and create your `.env` file:

   ```bash
   npm install
   cp .env.example .env
   ```

2. In `.env`, choose `LOGIN_USER` and `LOGIN_PASSWORD`, and change the database password (in `POSTGRES_PASSWORD` and in `DATABASE_URL`). Then hash your login password:

   ```bash
   node scripts/hash-password.mjs
   ```

3. Start the database and create the tables:

   ```bash
   docker compose up -d
   npx drizzle-kit push
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Log in on `/login` to edit the content from `/admin`. To look inside the database, open Adminer on [http://localhost:8081](http://localhost:8081) (system: PostgreSQL, server: `db`).

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
