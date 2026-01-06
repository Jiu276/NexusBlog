# NexusBlog - Comprehensive Tech & Lifestyle Blog

A modern, responsive blog website built with Next.js 14, featuring technology insights, product reviews, and platform recommendations.

## Features

- 🏠 **Homepage (Landing Page)** - Beautiful hero section with featured articles and products
- 📝 **Blog System** - Full blog with categories, search, pagination, and date sorting
- 📄 **Blog Detail Pages** - Individual article pages with related posts
- 🛍️ **Product Reviews** - Comprehensive product pages with detailed reviews
- 📱 **Responsive Design** - Mobile-first, fully responsive across all devices
- 🎨 **Smooth Animations** - Framer Motion animations and transitions
- 🔍 **Search & Filter** - Search articles and filter by categories
- 📊 **Pagination** - Easy navigation through blog posts
- 🔝 **Back to Top** - Smooth scroll to top button
- 🌐 **Social Media Integration** - Working social media links in footer and contact page
- 📅 **10 Blog Articles** - Articles from January to November 2025 with images
- 🎯 **Product Pages** - 5 detailed product reviews with pros/cons

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
NexusBlog/
├── app/
│   ├── about/          # About page
│   ├── blog/           # Blog listing and detail pages
│   ├── contact/        # Contact page
│   ├── products/       # Product listing and detail pages
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Homepage
├── components/
│   ├── BackToTop.tsx   # Back to top button
│   ├── Footer.tsx      # Footer component
│   └── Header.tsx      # Header/Navigation
├── data/
│   ├── blogPosts.ts    # Blog post data
│   └── products.ts     # Product data
└── public/             # Static assets
```

## Pages

- **/** - Homepage with hero section and featured content
- **/blog** - Blog listing with search, categories, and pagination
- **/blog/[id]** - Individual blog post pages
- **/products** - Product listing page
- **/products/[id]** - Individual product review pages
- **/about** - About page with team information
- **/contact** - Contact page with form and information

## Features in Detail

### Blog System
- Articles sorted by date (newest first)
- Category filtering (Technology, Product Recommendations, Platform Recommendations)
- Full-text search functionality
- Pagination (6 posts per page)
- Related articles on detail pages

### Product Reviews
- Detailed product descriptions
- Pros and cons sections
- Key features listing
- Related products
- Rating system

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly navigation
- Optimized images

### Animations
- Smooth page transitions
- Scroll-triggered animations
- Hover effects on cards
- Loading states

## Customization

### Adding New Blog Posts

Edit `data/blogPosts.ts` and add new posts to the array:

```typescript
{
  id: '11',
  title: 'Your Article Title',
  excerpt: 'Brief description...',
  content: '<p>Full HTML content...</p>',
  category: 'Technology',
  author: 'Author Name',
  date: '2025-12-01',
  image: 'https://images.unsplash.com/...',
  featured: false,
}
```

### Adding New Products

Edit `data/products.ts` and add new products to the array.

### Styling

Modify `tailwind.config.js` to customize colors, fonts, and other design tokens.

## License

This project is open source and available for personal and commercial use.

## Support

For questions or issues, please contact us through the contact page or open an issue in the repository.

