# Travel Wave

Travel Wave is a production-style tourism website built with Next.js App Router, TypeScript, Tailwind CSS, and Prisma. It includes a premium responsive public website plus a real admin dashboard for editing page content, visa pages, domestic destinations, and blog posts.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite for local development
- Server Actions for forms and admin mutations

## Features

- Premium tourism website for visas, domestic tourism, flights, hotels, blog, and contact
- Dynamic visa category and country pages
- Dynamic domestic tourism destination pages
- Blog listing and single article pages
- Shared reusable inquiry form that stores leads in the database
- Admin login and CMS-style dashboard
- CRUD for visa countries, domestic destinations, and blog posts
- CRUD for homepage testimonials
- Editable singleton pages for Home, Flights, Hotels, About, and Contact
- Bilingual-ready architecture through centralized content models

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Generate Prisma client and create the local database:

```bash
npm run prisma:generate
npx prisma migrate dev --name init
```

4. Seed the demo content:

```bash
npm run prisma:seed
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin Login

The admin dashboard uses environment-based credentials for the first version.

- Admin URL: `/admin/login`
- Email: value from `ADMIN_EMAIL`
- Password: value from `ADMIN_PASSWORD`

This keeps the dashboard practical and functional without hardcoding content into the app. If you later want multi-user admin accounts, the project is ready to evolve toward a dedicated `AdminUser` model or Supabase/PostgreSQL authentication.

## Content Management

### Edit singleton pages

Use:

- `/admin/dashboard/content`

Managed pages:

- Home
- Flights
- Hotels
- About
- Contact

These pages store structured section data in the `PageContent` model using JSON fields for repeatable content such as service cards, process steps, FAQs, testimonials, and CTA blocks.

### Edit visa country pages

Use:

- `/admin/dashboard/visas`

Each visa country record includes:

- Country name and slug
- Category name and slug
- Hero and overview
- Highlights
- Required documents
- Application steps
- Services
- Processing time and fees
- FAQs
- CTA and SEO fields

### Edit domestic destinations

Use:

- `/admin/dashboard/destinations`

Each destination record includes:

- Title, slug, region, excerpt
- Hero and overview
- Highlights
- Packages
- Included and excluded items
- Itinerary
- Gallery
- FAQs
- CTA content

### Edit blog posts

Use:

- `/admin/dashboard/blog`

Each post supports:

- Title, slug, category, author, date
- Excerpt and cover image
- Featured toggle
- Structured article body using section objects

## Content Architecture

Core Prisma models:

- `PageContent`
- `VisaCountry`
- `Destination`
- `BlogPost`
- `Testimonial`
- `Inquiry`

This structure keeps the UI reusable and makes future CMS or locale expansion much easier.

## Adding More Countries Later

1. Go to `/admin/dashboard/visas`
2. Create a new visa country
3. Set the `categorySlug` to one of:
   - `european-union`
   - `arab-countries`
   - `asia`
   - `other-countries`
4. Save the entry

The new page will automatically appear in the correct public listing and route.

## Adding More Destinations Later

1. Go to `/admin/dashboard/destinations`
2. Create a destination
3. Fill package, itinerary, gallery, and FAQ JSON blocks
4. Save

The page will be available at `/domestic-tourism/[slug]`.

## Notes

- The workspace where this project was generated did not have Node.js installed, so dependencies were not installed and the app was not executed locally during generation.
- The codebase is prepared to be production-style and scalable, but you should run the install, Prisma migration, and seed steps before launch or further QA.
- For bilingual support later, introduce locale-aware fields or translation tables while keeping the current content query layer as the shared abstraction.
