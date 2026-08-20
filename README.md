# NCECTR Landing Page & Embedded Sanity Studio

Official web portal for the National Center of Environmental and Clinical Toxicology Research (NECTR) – Cairo University. Built with Next.js App Router, TypeScript, Tailwind CSS, and embedded Sanity CMS.

---

## Getting Started

### 1. Environment Configuration

Copy `.env.example` to `.env.local` and set your Sanity credentials:

```bash
cp .env.example .env.local
```

Required variables in `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
```

### 2. Development Server

Start the Next.js development server:

```bash
npm run dev
```

- **Website Application (Arabic RTL)**: [http://localhost:3000](http://localhost:3000)
- **Sanity Studio (Embedded CMS)**: [http://localhost:3000/studio](http://localhost:3000/studio)

---

##  Sanity CMS & CLI Operations

Sanity Studio is embedded directly into the Next.js App Router at `/studio`. Both the landing page and Studio are deployed together as a single unified application.

### Useful CLI Commands

Run Sanity CLI commands from the project root using `npx`:

```bash
# Login to Sanity account
npx sanity login

# Open Sanity Management Console
npx sanity manage

# Add CORS origin
npx sanity cors add
```

### CORS Configuration

- **Local Development**: Ensure `http://localhost:3000` is added to your Sanity project's CORS origins (with credentials allowed).
- **Production Deployment Note**: Before deploying to production, add your production custom domain (e.g., `https://your-domain.com`) to Sanity's CORS origins via `npx sanity cors add` or the Sanity Management Dashboard.

---

##  Architecture & Route Isolation

- `src/app/(site)`: Route group containing the public Arabic RTL landing page, Cairo typography, and design system global CSS.
- `src/app/studio/[[...tool]]`: Isolated catch-all route embedding Sanity Studio with custom LTR viewport setup and `noindex` metadata.
