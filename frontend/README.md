# NovaCart Frontend

A modern, premium e-commerce frontend built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Modern UI/UX**: Dark theme, glassmorphism, smooth animations.
- **Product Management**: Browse products, filter by category, search.
- **Cart System**: Add to cart, update quantities, remove items.
- **Authentication**: User login and registration.
- **Admin Dashboard**: View sales stats and recent orders.
- **Responsive**: Fully responsive design for all devices.

## Setup Instructions

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Project Structure

- `src/components`: Reusable UI components (Navbar, Footer, ProductCard).
- `src/pages`: Main application pages (Home, Shop, ProductDetails, Cart, Login, AdminDashboard).
- `src/context`: React Context for state management (CartContext, AuthContext).
- `src/api`: Axios configuration for backend integration.

## Backend Integration

Ensure your backend server is running on `http://localhost:5000`. The frontend uses a proxy in `vite.config.js` to forward `/api` requests to the backend.
