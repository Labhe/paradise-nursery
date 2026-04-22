# 🌿 Paradise Nursery Shopping Application

A modern, fully functional React.js e-commerce application for browsing and purchasing houseplants. Built with React, Redux Toolkit, and React Router.

![React](https://img.shields.io/badge/React-18-blue)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-1.9-purple)
![React Router](https://img.shields.io/badge/React_Router-6-red)

---

## 📋 Features

### 🏠 Home Page
- Beautiful full-screen landing page with background image
- App name and description
- "Get Started" button navigating to the product listing

### ℹ️ About Us Page
- Company story, mission, and product descriptions
- Why choose Paradise Nursery section

### 🌱 Product Listing Page
- 9 houseplants displayed across 3 categories (Indoor, Outdoor, Succulent)
- Each product shows thumbnail, name, price, and "Add to Cart" button
- Button disables and changes to "✓ Added to Cart" after adding

### 🛒 Shopping Cart
- Full cart management with Redux Toolkit
- Increase/decrease quantity controls
- Individual item subtotals and cart total
- Remove items from cart
- "Continue Shopping" and "Checkout" buttons
- Empty cart state with friendly message

### 📍 Navigation
- Sticky navbar with active page highlighting
- Dynamic cart badge showing total item count
- Links to Home, About, Plants, and Cart pages

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework (functional components) |
| React Router DOM | Client-side routing |
| Redux Toolkit | Global state management (cart) |
| CSS | Custom styling (no UI library) |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with cart badge
│   └── ProductCard.jsx     # Individual product display card
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── AboutUs.jsx         # About the company
│   ├── ProductList.jsx     # Product listing with categories
│   └── Cart.jsx            # Shopping cart page
├── redux/
│   ├── store.js            # Redux store configuration
│   └── cartSlice.js        # Cart slice (add, remove, qty)
├── App.js                  # Main app with routing
├── App.css                 # All styles
└── index.js                # Entry point with Redux Provider
```

---

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd paradise-nursery

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
```

---

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "@reduxjs/toolkit": "^1.x",
  "react-redux": "^8.x"
}
```

---

## 🗺️ Routes

| Path | Page | Description |
|---|---|---|
| `/` | Home | Landing page with hero section |
| `/about` | About Us | Company information |
| `/plants` | Product List | Browse plants by category |
| `/cart` | Cart | View and manage shopping cart |

---

## ✅ Redux Actions

| Action | Description |
|---|---|
| `addItem` | Adds item to cart (prevents duplicates) |
| `removeItem` | Removes item from cart |
| `increaseQuantity` | Increases item quantity by 1 |
| `decreaseQuantity` | Decreases quantity (removes if 1) |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
