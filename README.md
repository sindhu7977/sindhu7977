# Creator Outrank Landing Page

A bold, Gen Z-inspired marketing landing page built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. This project showcases a data-driven competitive analysis tool for YouTube creators.

## 🎨 Brand & Design

### Color Palette
- **Lime Green** (`#C3FF68`): Primary CTA highlights and accents
- **Hot Magenta** (`#FF38C8`): Secondary accents and emphasis
- **Black** (`#171717`): Base text and primary background
- **White** (`#FFFFFF`): Content surfaces and contrast blocks
- **Light Gray** (`#F7F7F7`): Separators and card backgrounds

### Typography
- **Primary Font**: Space Grotesk (Google Fonts)
- **Scale**:
  - H1: 64–80px (responsive)
  - H2: 32–48px (responsive)
  - Body: 18–20px (responsive)

### Design Tokens
- **Border Radius**: 12–16px for cards, buttons, inputs
- **Section Padding**: 
  - Desktop: 40–60px
  - Mobile: 20–30px

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Fonts**: Space Grotesk (via next/font/google)

## 📁 Project Structure

```
/home/engine/project/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Landing page
│   ├── demo/
│   │   └── page.tsx        # Interactive demo page
│   └── globals.css         # Global styles and custom theme
├── components/
│   ├── ui/                 # shadcn/ui base components
│   │   ├── button.tsx
│   │   ├── badge.tsx
│   │   ├── card.tsx
│   │   └── tabs.tsx
│   ├── Navigation.tsx      # Sticky nav with scroll effects
│   ├── Hero.tsx            # Hero section with motion
│   ├── HowItWorks.tsx      # 3-step process section
│   ├── Features.tsx        # Feature grid with color variants
│   ├── SampleOutput.tsx    # Interactive sample dashboard
│   ├── Pricing.tsx         # Pricing cards with toggle
│   ├── Testimonials.tsx    # Social proof carousel
│   └── StickyFooter.tsx    # Floating CTA button
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 🎯 Features Implemented

### Landing Page Sections

1. **Sticky Navigation**
   - Transparent on load, backdrop blur on scroll
   - Mobile hamburger menu
   - Smooth scroll to sections

2. **Hero Section**
   - Bold magenta background with animated blobs
   - Device mockup with dashboard preview
   - Primary and secondary CTAs
   - Floating annotation cards

3. **How It Works**
   - 3-step process cards
   - Icons and numbered badges
   - Stagger animations on scroll

4. **Feature Highlights**
   - 6 feature cards with alternating lime/magenta/white backgrounds
   - Icon-driven design
   - Hover scale effects

5. **Sample Output Preview**
   - Interactive tabs (Top Videos, AI Ideas, Tags)
   - Momentum metrics panel
   - Link to full demo page

6. **Pricing**
   - 3 pricing tiers (Free, Pro, Creator)
   - Monthly/Yearly toggle (UI-only)
   - Popular plan highlight

7. **Testimonials**
   - 3 creator testimonials
   - Avatar placeholders with color-coded initials
   - Horizontal scroll on mobile

8. **Sticky Footer CTA**
   - Floating button appears after first scroll
   - Desktop: bottom-right pill button
   - Mobile: fixed bottom bar

9. **Footer**
   - Multi-column layout
   - Social links placeholders
   - Copyright info

### Demo Page (`/demo`)
- Interactive sample dashboard
- Tabbed interface for insights
- Live metrics simulation

## ♿ Accessibility

- Semantic HTML (`header`, `main`, `section`, `nav`, `footer`)
- Skip-to-content link
- Keyboard focus styles
- ARIA labels on interactive elements
- Color contrast AA compliance
- `prefers-reduced-motion` support

## 🎨 Theme Customization

All brand colors and theme tokens are defined in `app/globals.css`:

```css
:root {
  --lime: #C3FF68;
  --magenta: #FF38C8;
  --black: #171717;
  --white: #FFFFFF;
  --light-gray: #F7F7F7;
  --radius: 0.75rem;
}
```

You can easily swap colors or adjust spacing by modifying these CSS variables.

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px
- All sections adapt from 360px to desktop

## 🚀 Deployment

### Vercel (Recommended)

This project is optimized for Vercel:

1. Push code to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/)
3. Deploy with one click

Environment variables (if needed):
- None required for static landing page

### Other Platforms

The project can be deployed to any Node.js hosting platform:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Railway
- Render

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
```

## 🧩 Adding New Components

To add shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add dialog
```

## 🤝 Contributing

This is a landing page project. For enhancements:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Open a pull request

## 📄 License

All rights reserved. Creator Outrank © 2024

## 🙏 Credits

- UI Components: [shadcn/ui](https://ui.shadcn.com/)
- Icons: [Lucide](https://lucide.dev/)
- Fonts: [Google Fonts](https://fonts.google.com/)
- Framework: [Next.js](https://nextjs.org/)
- Animations: [Framer Motion](https://www.framer.com/motion/)

---

Built with ❤️ and ⚡ for creators who want to outrank their competition.
