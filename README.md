# Marvel Comic Vault
![App Preview](https://imgix.cosmicjs.com/47a0daf0-9b27-11f1-b808-2563a0e22776-autopilot-photo-1635805737707-575885ab0820-1787072843286.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A bold, dark-themed Marvel fan site showcasing comics, series, and heroes & villains — powered by Cosmic.

## Features

- 🏠 Homepage with hero banner, featured comics, and featured series
- 📚 Comics archive with full issue details (cover, writer, artist, synopsis, release date)
- 📖 Series listing with universe, start year, description, and linked issues
- 🦸 Heroes & Villains gallery with powers, biography, and affiliation badges
- 🔗 Fully connected detail pages between comics, series, and characters
- 📱 Fully responsive, mobile-first design
- ⚡ Server Components for fast, secure data fetching

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a849117b4776005423bf10a&clone_repository=6a84931fb4776005423bf14c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: A Marvel comic book themed website dedicated to comic fandom."

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "marvel-comic-book-production-28ec2330-9b27-11f1-a213-4964b5a52e1b-app-2za4". The content is managed in Cosmic CMS with the following object types: characters, series, comics. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A Marvel comic book website that showcases comics, series, and characters (heroes & villains). Features include: a homepage with featured comics and series, a comics browser with issue details (cover image, writer, artist, synopsis, release date), a series listing page, a characters/heroes & villains gallery with powers and biography, individual detail pages for each comic/series/character, and a rich visual design inspired by Marvel's bold comic book aesthetic (dark background, red accents, dynamic typography). Content is managed via Cosmic CMS with types: Comics, Series, and Heroes & Villains.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) with the App Router
- [Cosmic](https://www.cosmicjs.com/docs) headless CMS via `@cosmicjs/sdk`
- TypeScript with strict typing
- Tailwind CSS for styling

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed
- A Cosmic account with this bucket connected

### Installation

```bash
bun install
```

Set your environment variables (see the Environment Variables setup provided in your dashboard):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Run the development server:

```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all comics sorted by release date, with series & characters populated
const response = await cosmic.objects
  .find({ type: 'comics' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

```typescript
// Fetch comics belonging to a specific series
const response = await cosmic.objects.find({
  type: 'comics',
  'metadata.series': seriesId
})
```

## Cosmic CMS Integration

This app reads from three Cosmic object types:

- **comics** — `cover_image`, `issue_number`, `series` (relationship), `release_date`, `writer`, `artist`, `synopsis`, `featured_characters` (relationship)
- **series** — `cover_image`, `universe`, `description`, `start_year`
- **characters** — `real_name`, `photo`, `affiliation`, `powers`, `biography`

Learn more about querying object relationships in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Push this repository to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Set the build command to `bun run build` and publish directory to `.next`
4. Add environment variables in the Netlify dashboard
5. Deploy
<!-- README_END -->