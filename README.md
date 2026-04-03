# ShopHub - Modern E-Commerce Website

A full-stack modern e-commerce website built with React, Node.js, Express, and MongoDB. Features a clean, professional, pixel-perfect UI/UX with fully responsive design.

## Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **State Management:** React Context API
- **Routing:** React Router v6

## Features

### Core Features
- ✅ Landing Page with hero section, featured products, and categories
- ✅ Product Listing Page with grid layout, filters, sort, and search
- ✅ Product Details Page with image gallery, quantity selector, and related products
- ✅ Shopping Cart System with add/remove/update quantity and localStorage persistence
- ✅ Checkout Page with billing/shipping form and order summary
- ✅ Mock payment checkout (no real payment gateway)
- ✅ Responsive design (mobile-first, tablet and desktop optimized)

### UI/UX
- ✅ Clean modern layout (Stripe/Shopify style)
- ✅ Dark mode toggle
- ✅ Toast notifications for cart actions
- ✅ Loading states and empty states
- ✅ Smooth hover effects and transitions

### Backend API
- ✅ Products API (CRUD operations)
- ✅ Cart API
- ✅ Orders API
- ✅ Users API (basic mock auth)

### Bonus Features
- ✅ Dark mode toggle
- ✅ Wishlist feature

## Project Structure

```
ecommerce/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── User.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   ├── CartContext.jsx
│   │   │   ├── ThemeContext.jsx
│   │   │   └── ToastContext.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderSuccessPage.jsx
│   │   │   └── WishlistPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
cd ecommerce
```

2. **Install Backend Dependencies:**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies:**
```bash
cd ../frontend
npm install
```

### Running the Application

**Option 1: With MongoDB**

1. Start MongoDB (local or provide connection string in backend/.env)

2. Start Backend:
```bash
cd backend
npm run dev
```
Server will run on http://localhost:5000

3. Start Frontend (in a new terminal):
```bash
cd frontend
npm run dev
```
Application will run on http://localhost:3000

**Option 2: Without MongoDB (Demo Mode)**

The application works without MongoDB using mock data. Just start both servers as above - the API will automatically fall back to mock data when MongoDB is not available.

### Environment Variables

**Backend (.env):**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/slug/:slug` - Get product by slug
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/featured/list` - Get featured products
-/products/categories/list `GET /api` - Get all categories

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:orderNumber` - Get order by number
- `POST /api/orders/create` - Create new order
- `POST /api/orders/:orderNumber/pay` - Mock payment

### Users
- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile

## Screenshots

The application features:
- Modern gradient hero section with CTA buttons
- Featured products carousel
- Category grid with hover effects
- Product cards with quick-add buttons
- Responsive navigation with search
- Shopping cart with real-time totals
- Checkout with form validation
- Dark mode support
- Toast notifications

## License

MIT License
