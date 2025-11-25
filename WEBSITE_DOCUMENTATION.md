# BOOKSTORE E-Commerce Website - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [File-by-File Explanation](#file-by-file-explanation)
5. [How the Website Works](#how-the-website-works)
6. [Key Features](#key-features)
7. [Code Explanations](#code-explanations)

---

## Project Overview

This is a modern e-commerce website for selling books online. It's built with React and provides a simple, clean interface for browsing books, adding them to a cart, and completing purchases. The website features:

- **Book Browsing**: View all available books with search and category filtering
- **Book Details**: See detailed information about each book
- **Shopping Cart**: Add books to cart, update quantities, and remove items
- **Checkout**: Complete purchase process (demo mode)
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on all devices (mobile, tablet, desktop)

---

## Technology Stack

### Core Technologies
- **React 18.3.1**: JavaScript library for building user interfaces
- **React Router DOM 6.26.0**: For client-side routing and navigation
- **Vite 7.2.2**: Fast build tool and development server
- **TailwindCSS 3.4.14**: Utility-first CSS framework for styling

### Development Tools
- **PostCSS**: CSS processing tool
- **Autoprefixer**: Automatically adds vendor prefixes to CSS

---

## Project Structure

```
rida/
├── public/              # Static files (images, etc.)
├── src/
│   ├── components/     # Reusable UI components
│   ├── context/        # React Context providers (state management)
│   ├── data/           # JSON data files (books, products)
│   ├── pages/          # Page components (routes)
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles
├── package.json        # Project dependencies and scripts
├── tailwind.config.js  # TailwindCSS configuration
└── vite.config.js      # Vite configuration
```

---

## File-by-File Explanation

### 1. Entry Point Files

#### `src/main.jsx`
**Purpose**: This is the entry point of the React application. It's the first file that runs when the website loads.

**Code Explanation**:
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- **Line 1-4**: Imports React, ReactDOM, the main App component, and global CSS styles
- **Line 6**: Creates a React root using the element with id "root" from `index.html`
- **Line 7-9**: Renders the App component wrapped in StrictMode (helps find potential problems)
- **StrictMode**: A development tool that highlights potential problems in the application

**How it works**: When the browser loads the page, this file runs first, finds the `<div id="root">` element in the HTML, and renders the entire React application inside it.

---

#### `src/App.jsx`
**Purpose**: Main application component that sets up routing, context providers, and the overall layout structure.

**Code Explanation**:
```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { DarkModeProvider } from './context/DarkModeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function App() {
  return (
    <DarkModeProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/books" element={<Books />} />
                <Route path="/book/:id" element={<BookDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </DarkModeProvider>
  );
}
```

**Line-by-Line Explanation**:
- **Line 1**: Imports routing components from React Router
- **Line 2-3**: Imports context providers for cart and dark mode state management
- **Line 4-5**: Imports Navbar and Footer components (shown on every page)
- **Line 6-10**: Imports page components for different routes
- **Line 14**: `DarkModeProvider` wraps everything to provide dark mode state to all components
- **Line 15**: `CartProvider` provides shopping cart functionality to all components
- **Line 16**: `Router` enables client-side routing (changing pages without page reload)
- **Line 17**: Main container with flexbox layout (min-h-screen = full height, flex flex-col = vertical layout)
- **Line 18**: Navbar component (appears at top of every page)
- **Line 19-26**: Main content area with route definitions:
  - `/` → Home page
  - `/books` → Books listing page
  - `/book/:id` → Individual book details (`:id` is a dynamic parameter)
  - `/cart` → Shopping cart page
  - `/checkout` → Checkout page
- **Line 28**: Footer component (appears at bottom of every page)

**How it works**: This component creates the overall structure. When a user navigates to different URLs, React Router matches the URL to a route and displays the corresponding component.

---

### 2. Context Providers (State Management)

#### `src/context/CartContext.jsx`
**Purpose**: Manages shopping cart state globally across the entire application.

**Key Functions**:
- `addToCart(product, quantity)`: Adds a book to the cart or increases quantity if already present
- `removeFromCart(productId)`: Removes a book from the cart
- `updateQuantity(productId, quantity)`: Updates the quantity of a book in the cart
- `clearCart()`: Removes all items from the cart
- `getCartTotal()`: Calculates total price of all items in cart
- `getCartItemsCount()`: Returns total number of items in cart

**Code Explanation**:
```javascript
const [cartItems, setCartItems] = useState(() => {
  const savedCart = localStorage.getItem('cart');
  return savedCart ? JSON.parse(savedCart) : [];
});
```
- Initializes cart state from localStorage (saves cart data in browser)
- If cart exists in localStorage, it loads it; otherwise starts with empty array

```javascript
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}, [cartItems]);
```
- Automatically saves cart to localStorage whenever cartItems changes
- This means cart persists even if user refreshes the page

```javascript
const addToCart = (product, quantity = 1) => {
  setCartItems((prevItems) => {
    const existingItem = prevItems.find((item) => item.id === product.id);
    if (existingItem) {
      return prevItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }
    return [...prevItems, { ...product, quantity }];
  });
};
```
- Checks if product already exists in cart
- If exists: increases quantity
- If new: adds product with quantity to cart

**How it works**: Any component can import `useCart()` hook to access cart functions and state. This allows cart functionality from anywhere in the app.

---

#### `src/context/DarkModeContext.jsx`
**Purpose**: Manages dark mode theme state across the application.

**Code Explanation**:
```javascript
const [isDark, setIsDark] = useState(() => {
  const saved = localStorage.getItem('darkMode');
  return saved ? JSON.parse(saved) : false;
});
```
- Loads dark mode preference from localStorage (remembers user's choice)

```javascript
useEffect(() => {
  localStorage.setItem('darkMode', JSON.stringify(isDark));
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [isDark]);
```
- Saves preference to localStorage
- Adds/removes 'dark' class from HTML element
- TailwindCSS uses this class to apply dark mode styles

**How it works**: When user toggles dark mode, it updates the state, saves to localStorage, and adds/removes the 'dark' class which triggers TailwindCSS dark mode styles.

---

### 3. Page Components

#### `src/pages/Home.jsx`
**Purpose**: The homepage that displays hero section, best sellers, and new arrivals.

**Key Features**:
- Hero section with call-to-action button
- Best Sellers section (first 6 books)
- New Arrivals section (last 6 books)

**Code Structure**:
```javascript
const Home = () => {
  const bestSellers = booksData.slice(0, 6);
  const newArrivals = booksData.slice(-6);
  
  return (
    <div>
      <HeroSection />
      <section>Best Sellers</section>
      <section>New Arrivals</section>
    </div>
  );
};
```

**How it works**: 
- Imports book data from JSON file
- Uses `slice()` to get first 6 and last 6 books
- Renders HeroSection component and two book grid sections
- Each section displays books using BookCard component

---

#### `src/pages/Books.jsx`
**Purpose**: Displays all books with search and category filtering functionality.

**Key Features**:
- Search bar (searches by title, author, or description)
- Category filter buttons
- Grid display of filtered books
- Results count

**Code Explanation**:
```javascript
const [searchTerm, setSearchTerm] = useState('');
const [selectedCategory, setSelectedCategory] = useState('All');
```
- Two state variables: one for search text, one for selected category

```javascript
const filteredBooks = useMemo(() => {
  return booksData.filter((book) => {
    const matchesSearch = 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = 
      selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
}, [searchTerm, selectedCategory]);
```
- `useMemo` optimizes performance by only recalculating when searchTerm or selectedCategory changes
- Filters books based on search text (title, author, description) AND category
- Returns books that match both criteria

**How it works**: 
- User types in search box → updates `searchTerm` state
- User clicks category button → updates `selectedCategory` state
- `filteredBooks` automatically recalculates
- Grid displays only matching books

---

#### `src/pages/BookDetails.jsx`
**Purpose**: Shows detailed information about a single book.

**Key Features**:
- Large book cover image with thumbnail gallery
- Book title, author, price, description
- Category badge
- Quantity selector
- Add to cart button
- Similar books section

**Code Explanation**:
```javascript
const { id } = useParams();
const [book, setBook] = useState(null);
const [selectedImageIndex, setSelectedImageIndex] = useState(0);
const [quantity, setQuantity] = useState(1);
```
- `useParams()` gets the book ID from URL (e.g., `/book/1` → id = "1")
- State for book data, selected image, and quantity

```javascript
useEffect(() => {
  const foundBook = booksData.find((b) => b.id === parseInt(id));
  if (foundBook) {
    setBook(foundBook);
  }
}, [id]);
```
- When component loads or ID changes, finds the book with matching ID
- Sets book state if found

```javascript
const handleAddToCart = () => {
  addToCart(book, quantity);
  navigate('/cart');
};
```
- Adds book to cart with selected quantity
- Redirects user to cart page

**How it works**:
1. User clicks on a book card → navigates to `/book/:id`
2. Component extracts ID from URL
3. Finds book data matching that ID
4. Displays book information
5. User can change quantity and add to cart

---

#### `src/pages/Cart.jsx`
**Purpose**: Displays shopping cart with all added items.

**Key Features**:
- List of cart items with images
- Quantity controls (increase/decrease)
- Remove item button
- Order summary with totals
- Proceed to checkout button
- Clear cart button

**Code Explanation**:
```javascript
const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
```
- Gets cart data and functions from CartContext

```javascript
if (cartItems.length === 0) {
  return <EmptyCartMessage />;
}
```
- Shows empty cart message if no items

```javascript
{cartItems.map((item) => (
  <div key={item.id}>
    <img src={item.images[0]} />
    <h3>{item.title}</h3>
    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
    <span>{item.quantity}</span>
    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
    <button onClick={() => removeFromCart(item.id)}>Remove</button>
  </div>
))}
```
- Maps through cart items and displays each one
- Each item has controls to update quantity or remove

**How it works**:
- Displays all items from cart state
- User can update quantities or remove items
- Order summary calculates and displays total
- Clicking "Proceed to Checkout" navigates to checkout page

---

#### `src/pages/Checkout.jsx`
**Purpose**: Final step in purchase process (demo mode).

**Key Features**:
- Order summary with all items
- Payment form (disabled - demo only)
- Place order button

**Code Explanation**:
```javascript
const handlePlaceOrder = () => {
  alert('Order placed successfully! (This is a demo)');
  clearCart();
};
```
- Shows success message
- Clears cart after "order"

**How it works**: 
- Displays cart items and total
- Shows dummy payment form
- When user clicks "Place Order", shows alert and clears cart
- In a real application, this would process payment through a payment gateway

---

### 4. Component Files

#### `src/components/Navbar.jsx`
**Purpose**: Navigation bar that appears on every page.

**Key Features**:
- Logo/Brand name
- Navigation links (Home, Books, Cart)
- Dark mode toggle
- Cart icon with item count badge
- Mobile responsive menu

**Code Explanation**:
```javascript
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
```
- State to control mobile menu visibility

```javascript
const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/books', label: 'Books' },
  { path: '/cart', label: 'Cart' },
];
```
- Array of navigation links

```javascript
{getCartItemsCount() > 0 && (
  <span className="badge">{getCartItemsCount()}</span>
)}
```
- Shows cart count badge only if cart has items

**How it works**: 
- Fixed at top of page
- Highlights active route
- Shows cart count from CartContext
- Mobile menu toggles on small screens

---

#### `src/components/BookCard.jsx`
**Purpose**: Reusable component to display a book in a card format.

**Key Features**:
- Book cover image
- Title, author, description
- Price
- Hover effects
- Link to book details page

**Code Explanation**:
```javascript
const BookCard = ({ book }) => {
  return (
    <Link to={`/book/${book.id}`}>
      <div className="card">
        <img src={book.images[0]} alt={book.title} />
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
        <p>{book.description}</p>
        <span>₹{book.price.toFixed(0)}</span>
      </div>
    </Link>
  );
};
```

**How it works**: 
- Receives book data as prop
- Displays book information in a styled card
- Clicking card navigates to book details page
- Used in Home, Books, and BookDetails pages

---

#### `src/components/HeroSection.jsx`
**Purpose**: Large banner section on homepage.

**Key Features**:
- Full-screen background image
- Heading text
- Call-to-action button

**Code Explanation**:
```javascript
<section className="relative h-screen">
  <div className="absolute inset-0">
    <img src="background.jpg" />
    <div className="overlay" />
  </div>
  <div className="content">
    <h1>Discover Your Next Great Read</h1>
    <Link to="/books">
      <button>Browse Books</button>
    </Link>
  </div>
</section>
```

**How it works**: 
- Full viewport height section
- Background image with dark overlay
- Centered text and button
- Button links to books page

---

#### `src/components/Footer.jsx`
**Purpose**: Footer section with links and information.

**Key Features**:
- Brand information
- Quick links
- Categories
- Contact information
- Social media icons

**How it works**: 
- Displays at bottom of every page
- Contains navigation links and contact info
- Responsive grid layout

---

#### `src/components/DarkModeToggle.jsx`
**Purpose**: Button to toggle between light and dark themes.

**Code Explanation**:
```javascript
const { isDark, toggleDarkMode } = useDarkMode();

return (
  <button onClick={toggleDarkMode}>
    {isDark ? <SunIcon /> : <MoonIcon />}
  </button>
);
```

**How it works**: 
- Gets dark mode state from DarkModeContext
- Shows sun icon in dark mode, moon icon in light mode
- Clicking toggles theme

---

### 5. Data Files

#### `src/data/books.json`
**Purpose**: Contains all book data (titles, authors, prices, images, descriptions, categories).

**Structure**:
```json
[
  {
    "id": 1,
    "title": "Book Title",
    "author": "Author Name",
    "price": 499,
    "images": ["url1", "url2"],
    "description": "Book description...",
    "category": "Fiction"
  }
]
```

**How it works**: 
- Static JSON file with book information
- Imported by pages that need book data
- In a real application, this would come from a database/API

---

### 6. Configuration Files

#### `package.json`
**Purpose**: Defines project dependencies and scripts.

**Key Scripts**:
- `npm run dev`: Starts development server
- `npm run build`: Creates production build
- `npm run preview`: Previews production build

**Dependencies**:
- React: UI library
- React Router: Routing
- TailwindCSS: Styling
- Vite: Build tool

---

#### `tailwind.config.js`
**Purpose**: Configures TailwindCSS with custom colors and settings.

**Key Features**:
- Custom gold color palette
- Dark mode support
- Custom shadow utilities

---

## How the Website Works (User Flow)

### 1. **Homepage Load**
- User visits website → `main.jsx` runs → `App.jsx` renders
- `App.jsx` sets up routing and context providers
- Home page displays with hero section and book sections

### 2. **Browsing Books**
- User clicks "Browse Books" or navigates to `/books`
- Books page loads with all books
- User can search or filter by category
- Results update in real-time

### 3. **Viewing Book Details**
- User clicks on a book card
- Navigates to `/book/:id` (e.g., `/book/1`)
- BookDetails page loads with book information
- User can view images, read description, select quantity

### 4. **Adding to Cart**
- User clicks "Add to Cart" button
- Book added to cart state (managed by CartContext)
- Cart saved to localStorage
- User redirected to cart page

### 5. **Managing Cart**
- Cart page shows all added items
- User can increase/decrease quantities
- User can remove items
- Order summary shows total

### 6. **Checkout**
- User clicks "Proceed to Checkout"
- Checkout page shows order summary
- User clicks "Place Order" (demo)
- Cart cleared, success message shown

---

## Key Features Explained

### 1. **State Management with Context API**
- **CartContext**: Manages cart state globally
- **DarkModeContext**: Manages theme state globally
- Any component can access these using hooks (`useCart()`, `useDarkMode()`)

### 2. **Routing with React Router**
- Client-side routing (no page reloads)
- URL changes trigger component rendering
- Dynamic routes (`/book/:id`) for individual books

### 3. **LocalStorage Persistence**
- Cart data saved to browser localStorage
- Dark mode preference saved
- Data persists across page refreshes

### 4. **Responsive Design**
- TailwindCSS utility classes for responsive layouts
- Mobile-first approach
- Works on all screen sizes

### 5. **Dark Mode**
- Toggle between light and dark themes
- Preference saved to localStorage
- TailwindCSS dark mode classes applied dynamically

---

## Code Patterns and Concepts Used

### 1. **React Hooks**
- `useState`: Manages component state
- `useEffect`: Handles side effects (API calls, localStorage)
- `useContext`: Accesses context values
- `useParams`: Gets route parameters
- `useNavigate`: Programmatic navigation
- `useMemo`: Optimizes expensive calculations

### 2. **Component Composition**
- Small, reusable components
- Components combined to build pages
- Props passed down for data flow

### 3. **Conditional Rendering**
```javascript
{cartItems.length === 0 ? <EmptyCart /> : <CartItems />}
```
- Shows different content based on conditions

### 4. **Array Methods**
- `map()`: Renders lists of items
- `filter()`: Filters arrays based on conditions
- `find()`: Finds single item in array
- `reduce()`: Calculates totals

### 5. **Event Handling**
```javascript
onClick={() => addToCart(book)}
onChange={(e) => setSearchTerm(e.target.value)}
```
- Functions called when user interacts with UI

---

## Summary

This e-commerce website is built with modern React practices:

1. **Component-Based Architecture**: Reusable components
2. **State Management**: Context API for global state
3. **Routing**: React Router for navigation
4. **Styling**: TailwindCSS for responsive design
5. **Data Persistence**: LocalStorage for cart and preferences
6. **User Experience**: Simple, clean interface with dark mode

The code is organized, maintainable, and follows React best practices. Each file has a specific purpose, making it easy to understand and modify.

---

## How to Run the Project

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## Conclusion

This documentation provides a complete overview of the BOOKSTORE e-commerce website. Each file is explained with its purpose, key features, and how it works. The code follows React best practices and provides a solid foundation for an e-commerce application.

For questions or further explanations, refer to the individual file sections above.

