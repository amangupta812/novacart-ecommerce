# 🛒 NovaCart - Full Stack E-Commerce Platform

NovaCart is a modern **full-stack e-commerce web application** built using the MERN stack. It provides a seamless shopping experience for users and a powerful admin dashboard for managing products, users, and orders.

🔗 **Live Demo:** https://novacart-store.netlify.app/
💻 **GitHub Repo:** https://github.com/amangupta812/novacart-ecommerce

---

## 🚀 Features

### 👤 User Features

* User Authentication (JWT-based login/signup)
* Browse products with category filtering
* Product details with images and pricing
* Add to Cart & update quantities
* Persistent cart across sessions
* Order placement system

---

### 🛠️ Admin Features

* Secure Admin Dashboard
* Add / Update / Delete Products
* Manage Categories (Hierarchical)
* View all users and orders
* Update order status (processing, shipped, delivered)
* Inventory management with stock tracking

---

### 🎯 Core Functionalities

* 🔐 JWT Authentication & Protected Routes
* 🛒 Dynamic Cart System
* 📦 Order Management System
* 🧠 Advanced Product Schema (pricing, tax, discount)
* 📊 Admin Analytics (Revenue, Orders, Products)
* 🌐 REST API Architecture

---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Framer Motion
* Axios
* React Context API

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

---

## 🧱 Project Architecture

The application follows a **layered architecture**:

Client → Frontend (React) → API (Express) → Controllers → Services → MongoDB

* Separation of concerns for scalability
* Secure middleware-based authentication
* Modular backend structure

---

## 📁 Folder Structure

```bash
novacart-ecommerce/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── services/
│
├── novacart-backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   └── config/
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/amangupta812/novacart-ecommerce.git
cd novacart-ecommerce
```

### 2️⃣ Install Dependencies

#### Frontend

```bash
cd frontend
npm install
```

#### Backend

```bash
cd ../novacart-backend
npm install
```

---

### 3️⃣ Environment Variables

Create a `.env` file in backend:

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=5000
```

---

### 4️⃣ Run Application

#### Start Backend

```bash
npm run dev
```

#### Start Frontend

```bash
cd ../frontend
npm run dev
```

---

## 🔄 API Endpoints (Sample)

| Method | Endpoint           | Description      |
| ------ | ------------------ | ---------------- |
| POST   | /api/auth/login    | User Login       |
| POST   | /api/auth/register | User Signup      |
| GET    | /api/products      | Get all products |
| POST   | /api/orders        | Create order     |
| GET    | /api/admin/users   | Get all users    |

---

## 📸 Screenshots

* Homepage
* Product Page
* Cart Page
* Admin Dashboard

*(Add screenshots here for better presentation)*

---

## 🚧 Future Improvements

* 💳 Payment Gateway Integration (Stripe / Razorpay)
* ⭐ Product Reviews & Ratings
* ❤️ Wishlist System
* 🔍 Advanced Search (MongoDB text search)
* 📧 Email Notifications
* 🤖 AI-based Product Recommendations

---

## 🧠 Learning Outcomes

* Full-stack MERN development
* REST API design
* Authentication & security (JWT, RBAC)
* MongoDB schema design
* Real-world project architecture

---

## 🙌 Author

**Aman Gupta**
🎓 B.Tech CSE | MERN Stack Developer

* GitHub: https://github.com/amangupta812

---

## ⭐ Show Your Support

If you like this project, please ⭐ the repository!

---
