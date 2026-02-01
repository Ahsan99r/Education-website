# Education Management System (LMS)

A comprehensive Education Management System built with Next.js (Frontend) and Express/Prisma (Backend).

## Project Structure
- `client/`: Next.js frontend application.
- `server/`: Express.js backend API.

## Deployment Instructions

### 1. Backend (Render)
- Go to [Render](https://render.com/).
- Click **New +** > **Blueprint**.
- Connect your GitHub repository.
- Render will automatically detect `render.yaml` and set up the Express server and a PostgreSQL database.
- **Note:** Ensure you update `server/prisma/schema.prisma` to use `provider = "postgresql"` before deploying.

### 2. Frontend (Vercel)
- Go to [Vercel](https://vercel.com/).
- Import your GitHub repository.
- Select the `client` folder as the Root Directory.
- Add your environment variables (from `client/.env.local`).
- Click **Deploy**.

## Local Development
1. Clone the repo.
2. Install dependencies in both `client` and `server` folders.
3. Set up `.env` files.
4. Run `npm run dev` in both folders.


## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn/UI
- **Backend:** Node.js, Express, Prisma ORM
- **Database:** PostgreSQL
- **Auth:** JWT (HttpOnly Cookies)
- **Payments:** Stripe (Ready)

## Prerequisites

- Node.js (v18+)
- PostgreSQL Database
- npm or yarn

## Getting Started

### 1. Database Setup

Ensure your PostgreSQL database is running. Update the `server/.env` file with your credentials.

### 2. Backend Setup

```bash
cd server
npm install
# Create .env file based on .env template if not exists
# Update DATABASE_URL in .env

# Run migrations and generate client
npx prisma db push
npx prisma generate

# Seed the database (Optional)
npm run seed

# Start server
npm run dev
```

The server will start on `http://localhost:8000`.

### 3. Frontend Setup

```bash
cd client
npm install
# Create .env.local if not exists and add:
# NEXT_PUBLIC_API_URL="http://localhost:8000"

# Start client
npm run dev
```

The client will start on `http://localhost:3000`.

## Features Implemented

- **Authentication:** Secure Login/Register with JWT & Role based access (Student/Instructor).
- **Course Management:** Create courses, modules, and lessons (Instructor).
- **Course Browsing:** View available courses (Public/Student).
- **Dashboard:** Student and Instructor specific dashboards.
- **Database:** robust Relational Schema with Prisma.

## Default Accounts (after seeding)

- **Instructor:** `instructor@example.com` / `password123`
- **Student:** `student@example.com` / `password123`

## License

MIT
