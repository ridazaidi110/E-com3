# LUXE - Premium E-Commerce Website

A modern, luxury-brand e-commerce website built with React, Vite, TailwindCSS, and Framer Motion.

## Features

- 🎨 **Modern Luxury UI** - Apple/Nike/Zara style design with clean white/black/gold color palette
- 🖼️ **High-Quality Images** - 20-25 demo products with beautiful product images
- 🎭 **Smooth Animations** - Framer Motion animations throughout
- 🌙 **Dark Mode** - Full dark mode support with smooth transitions
- 🛒 **Shopping Cart** - Full cart functionality with localStorage persistence
- 📱 **Fully Responsive** - Works beautifully on all screen sizes
- ⚡ **Fast Performance** - Built with Vite for optimal performance

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx       # Navigation bar with scroll effects
│   ├── Footer.jsx       # Footer component
│   ├── ProductCard.jsx  # Product card with hover effects
│   ├── HeroSection.jsx  # Hero banner component
│   ├── CategoryBanner.jsx # Category banner component
│   ├── AnimatedButton.jsx # Animated button component
│   └── DarkModeToggle.jsx # Dark mode toggle
├── context/             # React Context providers
│   ├── CartContext.jsx  # Shopping cart state management
│   └── DarkModeContext.jsx # Dark mode state management
├── pages/               # Page components
│   ├── Home.jsx         # Home page
│   ├── Products.jsx     # Products listing page
│   ├── ProductDetails.jsx # Product detail page
│   ├── Cart.jsx         # Shopping cart page
│   └── Checkout.jsx     # Checkout page
├── data/                # Data files
│   └── products.json    # Product data
├── App.jsx              # Main app component with routing
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Features in Detail

### Pages

1. **Home Page**
   - Full-screen hero banner with animated text
   - Featured products grid
   - Category banners with large images
   - Sale banner section

2. **Products Page**
   - Product grid with search functionality
   - Category filters
   - 3D hover effects on product cards
   - Image zoom on hover

3. **Product Details Page**
   - Large product image with zoom
   - Image gallery slider
   - Quantity selector
   - Add to cart functionality

4. **Cart Page**
   - Product thumbnails
   - Quantity updates
   - Remove items
   - Order summary
   - Animated transitions

5. **Checkout Page**
   - Order summary with images
   - Dummy payment form
   - Professional design

### Components

- **Navbar**: Transparent to solid on scroll, mobile menu, cart counter
- **Footer**: Gold accent headings, responsive grid layout
- **ProductCard**: Image zoom, shadow lift, 3D hover effects
- **HeroSection**: Full-screen image, animated text, scroll indicator
- **CategoryBanner**: Large background images, overlay effects
- **AnimatedButton**: Multiple variants with hover animations
- **DarkModeToggle**: Smooth theme switching

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette. The gold accent color can be adjusted in the `colors.gold` section.

### Products

Edit `src/data/products.json` to add, remove, or modify products. Each product should have:
- `id`: Unique identifier
- `name`: Product name
- `price`: Product price
- `images`: Array of image URLs (3-4 images recommended)
- `description`: Product description
- `category`: Product category

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

