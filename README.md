# Nil Tech IT - Modern IT Solutions Website

A modern, responsive, and feature-rich website for Nil Tech IT, built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- **Modern Design**: Clean, professional UI with gradient accents and smooth animations
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Micro-animations**: Smooth Framer Motion animations throughout
- **Component-based**: Built with reusable shadcn/ui components
- **TypeScript**: Type-safe development experience
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured data
- **Dark Mode**: Full dark mode support
- **Performance Optimized**: Fast loading with Next.js App Router

## 📦 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd niltechit
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
niltechit/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   ├── not-found.tsx       # 404 page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── navigation.tsx      # Header navigation
│   ├── hero-section.tsx    # Hero section
│   ├── about-section.tsx   # About section
│   ├── services-section.tsx # Services section
│   ├── portfolio-section.tsx # Portfolio section
│   ├── contact-section.tsx  # Contact form
│   └── footer.tsx          # Footer
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## 🎨 Key Sections

### Hero Section
- Eye-catching gradient design
- Animated statistics
- Call-to-action buttons
- Scroll indicator

### About Section
- Company statistics
- Core values
- Achievements list
- Interactive cards

### Services Section
- 12 service offerings
- Icon-based cards
- Hover effects
- Color-coded categories

### Portfolio Section
- Tabbed project categories
- Project cards with tags
- Badge indicators
- Responsive grid layout

### Contact Section
- Contact form with validation
- Contact information cards
- Multiple contact methods
- Newsletter subscription

## 🎭 Animations

The website uses Framer Motion for smooth, performant animations:
- Fade-in effects on scroll
- Hover animations
- Staggered children animations
- Scale and rotate transforms
- Background gradient animations

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Responsive navigation with mobile menu
- Adaptive grid layouts
- Touch-friendly interactions

## 🚢 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

### Other Platforms

Build the production version:

```bash
npm run build
npm start
```

## 🔧 Customization

### Colors

Edit the color scheme in `app/globals.css`:

```css
:root {
  --primary: /* your color */;
  --secondary: /* your color */;
  /* ... */
}
```

### Content

Update content in component files:
- Company info: `components/about-section.tsx`
- Services: `components/services-section.tsx`
- Projects: `components/portfolio-section.tsx`

### Metadata

Update SEO metadata in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Title",
  description: "Your Description",
  // ...
};
```

## 📄 License

This project is proprietary and confidential.

## 👥 Contact

For inquiries, please contact:
- Email: info@niltechit.com
- Phone: +880 1896-002551

---

Built with ❤️ by Nil Tech IT
