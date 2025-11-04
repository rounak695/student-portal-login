# Student Portal - Modern Login Page

A beautiful, modern student login webpage built with React, Tailwind CSS, and Framer Motion.

## Features

- ✨ Modern, futuristic design with green, yellow, and white color scheme
- 🎨 Glassmorphism effects and smooth animations
- 📱 Fully responsive design (desktop and mobile)
- 🖼️ Automatic image carousel with fade transitions (4 images, 3-second intervals)
- 🎭 Interactive hover effects on buttons and inputs
- ⚡ Smooth page load animations
- 🔒 Secure password input with show/hide toggle

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Place images in public folder:**
   Make sure your images (1.png, 2.png, 3.png, 4.png) are in the `public/` folder.
   
   **Option 1 - Manual:** Copy your PNG images to the `public/` folder:
   ```
   public/
     ├── 1.png
     ├── 2.png
     ├── 3.png
     └── 4.png
   ```
   
   **Option 2 - Automated:** If your images are in the root directory, run:
   ```bash
   ./setup-images.sh
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## Project Structure

```
├── public/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   └── 4.png
├── src/
│   ├── components/
│   │   ├── LoginForm.jsx
│   │   └── ImageCarousel.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Google Fonts** - Poppins and Inter fonts

## Design Features

- **Glassmorphism**: Transparent card with backdrop blur
- **Gradient Buttons**: Green-to-yellow gradient on hover
- **Smooth Transitions**: All interactions have smooth animations
- **Image Carousel**: Auto-rotating images with fade effect
- **Responsive Layout**: Mobile-first design approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

