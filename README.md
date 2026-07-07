# Opportunity Board

A locally managed public board for posting jobs and finding people looking for work.

Admins can create, edit, close, and delete posts. Visitors can browse opportunities, search/filter listings, and contact posters through phone or WhatsApp.

## Features

- Public job and work-seeker listings
- Search by title, description, and location
- Filter by post type, category, and location
- Pagination
- Public post detail pages
- Call and WhatsApp contact buttons
- Admin authentication
- Admin dashboard with post counts, search, and pagination
- Create, edit, close, and delete posts
- Image upload with browser-side compression
- Supabase Storage image hosting
- Old image cleanup when replacing an image
- Responsive mobile-friendly UI
- Public SEO and Open Graph metadata
- Admin pages protected from search indexing

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Supabase Storage
- Lucide React
- `browser-image-compression`

## Main Routes

| Route                    | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `/`                      | Public listings, search, filters, pagination |
| `/posts/[id]`            | Public post details and contact actions      |
| `/admin/login`           | Admin login                                  |
| `/admin`                 | Admin dashboard                              |
| `/admin/new`             | Create a post                                |
| `/admin/posts/[id]/edit` | Edit, close, or delete a post                |
| `/api/upload`            | Upload images to Supabase Storage            |

## Post Fields

Each post contains:

- Title
- Description
- Type: `JOB` or `SEEKING_WORK`
- Category
- Location
- Optional image
- Phone number
- WhatsApp number
- Status: `OPEN` or `CLOSED`

Only `OPEN` posts appear publicly.

## Image Uploads

Images are compressed in the browser before upload:

- Maximum file size: `1 MB`
- Maximum width/height: `1200px`
- Storage bucket: `post-images`

When an admin replaces an image, the previous image is removed from Supabase Storage after the new upload succeeds.

## Environment Variables

Create a `.env` file with the required values:

```env
DATABASE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Add any admin authentication secret/password variables required by `lib/admin-auth.ts`.

Do not expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code.

## Database

The Prisma `Post` model includes:

```prisma
enum PostType {
  JOB
  SEEKING_WORK
}

enum PostStatus {
  OPEN
  CLOSED
}
```

After changing the Prisma schema:

```bash
pnpm prisma db push
pnpm prisma generate
```

## Development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Create a production build:

```bash
pnpm build
```

## Deployment

The project is deployed through [Vercel](https://vercel.com?utm_source=chatgpt.com).

Ensure production environment variables are configured before deploying. Pushes to the connected repository trigger a new deployment.

## Future Improvements

- Delete Supabase image files when deleting posts
- Validate Indian phone and WhatsApp numbers
- Add analytics
- Add rate limiting/spam protection
- Add public post submission with admin approval
