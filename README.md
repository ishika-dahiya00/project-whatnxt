# WhatNxt

A modern, responsive landing page for WhatNxt - a comprehensive CUET (Common University Entrance Test) preparation platform that helps students connect through communities, prepare for exams, and explore universities.

## 🚀 Tech Stack

- **React 19** - Modern React with latest features
- **Vite 7** - Fast build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Swiper** - Touch slider component library

## ✨ Features

### Core Functionality
- **CUET Preparation** - Select subjects, view chapters & topics, practice with previous year papers, and track progress
- **Bright Communities** - Join thriving academic communities for mutual learning and growth
- **University Explorer** - Explore CUET participating universities, check courses, eligibility, fees, and admission details

### Key Sections
- Hero section with compelling call-to-action
- Who We Are section with visual storytelling
- Features showcase
- Community benefits with interactive elements
- Prep features with detailed capabilities
- University explorer functionality
- Testimonials from users
- Download app CTAs

## 📁 Project Structure

```
project-whatnxt/
├── public/                 # Static assets
├── src/
│   ├── assets/
│   │   └── images/        # Image assets (decorations, people, mobile screenshots)
│   ├── components/         # React components
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── WhoWeAre.jsx
│   │   ├── FeaturesSection.jsx
│   │   ├── CommunityBenefits.jsx
│   │   ├── PrepFeatures.jsx
│   │   ├── UniversityExplorer.jsx
│   │   ├── CommunitiesSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── Home.jsx        # Main page component
│   ├── App.jsx             # Root app component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles and Tailwind imports
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
├── postcss.config.js       # PostCSS configuration
├── eslint.config.js        # ESLint configuration
└── package.json           # Dependencies and scripts
```

## 🛠️ Installation

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-whatnxt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

6. **Run linter**
   ```bash
   npm run lint
   ```

## 🎨 Design Features

- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **Modern UI/UX** - Clean, professional design with smooth transitions
- **Accessibility** - ARIA labels, semantic HTML, keyboard navigation support
- **Performance Optimized** - Fast load times and smooth animations
- **Consistent Spacing** - Tailwind utility classes for uniform spacing

## 📱 Responsive Breakpoints

- Mobile: Default (< 640px)
- Tablet: `sm:` (640px+)
- Desktop: `lg:` (1024px+)
- Large Desktop: `xl:` (1280px+)

## 🔧 Development

### Code Style
- Functional components with hooks
- Consistent naming conventions (PascalCase for components)
- Minimal inline styles (prefer Tailwind classes)
- Semantic HTML elements
- Proper accessibility attributes

### Component Guidelines
- Each component is self-contained
- Props are properly typed and documented
- Reusable patterns are extracted
- Images include proper alt text and dimensions

## 📝 Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

© 2024 EDUSPHERE TECHNOLOGIES LLP. All Rights Reserved.

## 🤝 Contributing

This is a private project. For contributions or inquiries, please contact the development team.

---

Built with ❤️ using React + Vite + Tailwind CSS
