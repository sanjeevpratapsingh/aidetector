# Modern Portfolio Website

A stunning personal portfolio website built with Next.js 15, Three.js, and modern animation libraries.

## 🚀 Features

- **Interactive 3D Background**: Stunning Three.js particle animation in the hero section
- **Smooth Animations**: Powered by Framer Motion for fluid page transitions and interactions
- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Glass-morphism effects and gradient designs
- **Type Animations**: Dynamic text typing animations
- **Interactive Components**: Hover effects, scroll animations, and interactive elements
- **Skills Showcase**: Filterable skills section with animated progress bars
- **Projects Gallery**: Beautiful project cards with hover effects
- **Contact Form**: Fully functional contact form with validation

## 🛠️ Technologies Used

### Core
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with improved performance
- **TypeScript** - Type-safe development

### 3D & Animation
- **Three.js** - 3D graphics and animations
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Framer Motion** - Animation library for React
- **GSAP** - Professional-grade animation library

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Custom CSS** - Glass-morphism and gradient effects

### Additional Libraries
- **react-intersection-observer** - Detect when elements enter viewport
- **react-type-animation** - Typing animation effects

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section with 3D background
│   │   ├── About.tsx       # About section
│   │   ├── Skills.tsx      # Skills showcase
│   │   ├── Projects.tsx    # Projects gallery
│   │   └── Contact.tsx     # Contact form
│   └── ui/
│       ├── Navigation.tsx  # Navigation bar
│       └── Footer.tsx      # Footer component
├── public/                 # Static assets
└── package.json
```

## 🎨 Customization

### Update Personal Information

1. **Navigation & Branding**: Edit `components/ui/Navigation.tsx`
2. **Hero Section**: Modify text in `components/sections/Hero.tsx`
3. **About Section**: Update stats and description in `components/sections/About.tsx`
4. **Skills**: Add your skills in `components/sections/Skills.tsx`
5. **Projects**: Add your projects in `components/sections/Projects.tsx`
6. **Contact Info**: Update contact details in `components/sections/Contact.tsx`

### Styling

- **Colors**: Modify gradient and color schemes in `app/globals.css` and `tailwind.config.ts`
- **Animations**: Adjust animation timings and effects in respective component files
- **3D Effects**: Customize particle effects in `components/sections/Hero.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Other Platforms

Build the project:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Fast Page Loads**: Optimized with Next.js 15
- **SEO Ready**: Proper meta tags and semantic HTML
- **Accessible**: WCAG compliant

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

Built with ❤️ using Next.js, Three.js, and Framer Motion
