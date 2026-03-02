# TechSmash

![TechSmash](https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=1200&h=300&fit=crop&auto=format)

A modern tech news platform inspired by TechCrunch, built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com/docs) CMS. TechSmash delivers breaking technology news with a bold editorial design, category-organized content, and dynamic author profiles.

## Features

- 🏠 **Dynamic Homepage** — Hero article, latest stories grid, category highlights
- 📰 **Article Pages** — Rich content with featured images and related stories
- 🏷️ **Category Pages** — Browse articles by topic with descriptions
- ✍️ **Author Profiles** — Bio, avatar, Twitter links, and authored articles
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- ⚡ **Server Components** — Fast rendering with Next.js 16 App Router
- 🎨 **Modern Design** — Bold typography, smooth animations, editorial layout
- 🔍 **SEO Optimized** — Proper metadata and semantic HTML

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=69a5ed9dd99bac4547e5b449&clone_repository=69a5eed7d7257d193dd76f09)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: A techcrunch clone"

### Code Generation Prompt

> "Build a Next.js application for a website called 'TechSmash'. The content is managed in Cosmic CMS with the following object types: categories, authors, articles. Create a beautiful, modern, responsive design with a homepage and pages for each content type. A techcrunch clone"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript 5](https://www.typescriptlang.org/) — Type safety

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with bucket configured

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd techsmash
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:

Create a `.env.local` file with your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Cosmic SDK Examples

### Fetching articles with related objects:
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: articles } = await cosmic.objects
  .find({ type: 'articles' })
  .props(['id', 'title', 'slug', 'metadata', 'created_at'])
  .depth(1)
```

### Fetching a single article by slug:
```typescript
const { object: article } = await cosmic.objects
  .findOne({ type: 'articles', slug: 'my-article' })
  .props(['id', 'title', 'slug', 'metadata', 'content', 'created_at'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses three content types from Cosmic:

| Object Type | Purpose | Key Metafields |
|-------------|---------|----------------|
| **articles** | News articles | headline, excerpt, content, featured_image, author, category, status_tag |
| **categories** | Topic organization | name, description |
| **authors** | Writer profiles | name, bio, avatar, twitter_handle |

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy

### Netlify
1. Push your code to GitHub
2. Import the repository on [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy

<!-- README_END -->