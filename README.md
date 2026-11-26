# Portfolio monorepo

Three independently deployable apps share this repository:

- `server/` — Express API for Vercel, Neon Postgres, JWT admin authentication, Cloudinary uploads, Groq AI, and Resend notifications.
- `client-public/` — recruiter-facing React/Vite site.
- `client-admin/` — React/Vite CMS dashboard.

Both frontends keep their entry point in `src/App.jsx`, page-level composition in `src/pages/`, and reusable interface pieces in `src/components/`. API calls live in `src/services/`; the admin also keeps dashboard state and actions in `src/hooks/`.

The admin navigation has separate Projects, Education, and Certifications pages. The public site exposes `/projects`, `/education`, and `/certifications` as separate pages linked from its top navigation.

## Local setup

Use Node.js 22 or newer and npm. From the repository root:

1. Copy `server/.env.example` to `server/.env` and fill in the values you have. Copy the relevant frontend `.env.example` to `.env` in each frontend folder. The local API URL defaults to `http://localhost:3000/api`.
2. Install dependencies with `npm install`.
3. For a new database, run `server/schema.sql` against Neon. If the tables already exist, run `server/migrations/002_profile_education_certifications.sql` and `server/migrations/003_project_multiple_images.sql` to add the profile and project fields.
4. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `server/.env`, then create or reset the admin account with `npm run seed:admin -w server`.
5. Start all three apps with `npm run dev`, or start them separately using `npm run dev:server`, `npm run dev:public`, and `npm run dev:admin`. The public site uses port 5173 and the admin uses 5174.

`ADMIN_PASSWORD` must be at least 12 characters. Never commit `.env` files. Public frontend variables are compiled into the website, so put only the API URL there.

## API paths

Public: `GET /api/profile`, `GET /api/projects`, `POST /api/contact`, `POST /api/ai/chat`, `POST /api/auth/login`.

JWT protected: `PUT /api/profile`, project create/update/delete at `/api/projects`, `GET /api/messages`, `PATCH /api/messages/:id/read`, `POST /api/ai/enhance`, `POST /api/ai/profile-suggestions`, `POST /api/ai/profile-from-resume` with multipart field `file`, `POST /api/upload` and `POST /api/upload/profile-image` with multipart field `file` for images, and `POST /api/upload/resume` with multipart field `file` for PDFs. Uploads are limited to 4 MB to fit Vercel's default function request size limit.

The CMS project editor accepts up to 10 images per project and displays them in a public gallery. Image URLs and Cloudinary IDs are stored in the `projects.images` JSONB column; the first image is also used as the project cover. The CMS profile page can generate headline and bio suggestions with Groq. Resume import extracts text from a text-based PDF, asks Groq to map resume facts to profile fields, and uploads the PDF to Cloudinary. The CMS shows a review draft before applying extracted details. The resume PDF text is sent to the configured Groq service for extraction. Uploaded profile images and PDF resumes are stored in Cloudinary; their URLs are saved to the existing `avatar_url` and `resume_url` profile fields when the profile is saved.

The contact endpoint saves to Postgres before attempting the optional Resend notification. Email delivery failure is logged and does not discard the saved inquiry.

## Deploy to Vercel

Import this GitHub repository three times, setting each Vercel project's Root Directory to `server`, `client-public`, or `client-admin`. Each app has its own Vercel configuration. For both frontends, set `VITE_API_URL` to the backend deployment URL followed by `/api`. Set `VITE_PUBLIC_URL` on the admin frontend to the public site URL if you want the dashboard's “View portfolio” link.

Set backend environment variables from `server/.env.example` in Vercel. `ALLOWED_ORIGINS` must be a comma-separated list of the exact public and admin frontend origins, with no trailing slash. Set the same variables for each Vercel environment you use (Preview and Production as needed). Run the schema once against Neon and run the seed script locally with production database credentials to create the first admin.

Cloudinary, Groq, and Resend features are optional at runtime; their routes report a configuration error when the related service is not configured. `DATABASE_URL` and `JWT_SECRET` are required for the API and admin authentication.
