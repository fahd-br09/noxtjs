# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Fast Performance**: Built with Next.js for optimal loading speeds
- **SEO Optimized**: Server-side rendering and proper meta tags
- **Type Safe**: Written in TypeScript for better development experience
- **Easy to Customize**: Well-structured code that's easy to modify

## Pages

- **Home**: Hero section with introduction, skills overview, and featured projects
- **About**: Detailed information about your background and experience
- **Projects**: Showcase of all your projects with descriptions and links
- **Contact**: Contact form and social media links

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### 1. Personal Information

Update the following files with your information:

- `src/app/layout.tsx` - Update the metadata (title, description)
- `src/components/Hero.tsx` - Add your name and title
- `src/app/about/page.tsx` - Add your background and experience
- `src/app/contact/page.tsx` - Update contact information and social links

### 2. Projects

Edit the projects array in:
- `src/app/projects/page.tsx` - All projects
- `src/components/FeaturedProjects.tsx` - Featured projects on home page

### 3. Skills

Update the skills array in `src/components/Skills.tsx` with your technologies.

### 4. Images

Replace the placeholder images in the `public` folder:
- `hero-placeholder.svg` - Your main profile picture
- `profile-placeholder.svg` - About page photo
- `project1-placeholder.svg` through `project4-placeholder.svg` - Project screenshots

### 5. Styling

The website uses Tailwind CSS. You can:
- Modify colors in `tailwind.config.js`
- Update global styles in `src/app/globals.css`
- Customize component styles directly in the JSX files

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

This Next.js app can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Render
- Any platform that supports Node.js

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library
- **ESLint** - Code linting

## Project Structure

```
src/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── FeaturedProjects.tsx
    ├── Hero.tsx
    ├── Navbar.tsx
    ├── ProjectCard.tsx
    └── Skills.tsx
```

## License

This project is open source and available under the [MIT License](LICENSE).