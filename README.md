# Modern EdTech Platform

A production-ready Learning Management System (LMS) built with Next.js 14, Node.js, Express, and PostgreSQL.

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
