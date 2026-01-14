# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and Vanilla JavaScript. Designed with a "Cyber-Minimalist" aesthetic, featuring glassmorphism, smooth animations, and a dark/light theme toggle.

## structure

```
/
├── index.html          # Main HTML entry point
├── css/
│   ├── main.css        # Base styles, variables, reset
│   ├── layout.css      # Grid/Flexbox structures
│   └── animations.css  # Keyframes and motion
├── js/
│   ├── theme-switcher.js # Dark/Light mode logic
│   └── main.js           # App logic (Portfolio, Typewriter, Validation)
└── screenshots/        # Project screenshots
```

## Features

- **Advanced UI Design**: Custom "Cyber" aesthetic with neon accents and glassmorphism.
- **Responsiveness**: Fully responsive grid layouts using CSS Grid and Flexbox.
- **Dark/Light Mode**: Persistent theme toggling using LocalStorage.
- **Dynamic Content**: JavaScript rendering for portfolio items.
- **Micro-interactions**: Hover effects, typewriter animation, and scroll-reveal animations.
- **Form Validation**: Client-side validation without external libraries.

## Setup

1. Clone the repository.
2. Open `index.html` in your browser.
3. No build step required!

## Customization

- Update `portfolioData` in `js/main.js` to change projects.
- Modify colors in `css/main.css` `:root` variables.
