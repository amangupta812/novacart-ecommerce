import { createBrowserRouter } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import { ROLES } from '../constants/roles';

// Pages
import Home from '../pages/user/Home';
import About from '../pages/user/About';
import Contact from '../pages/user/Contact';
import Shop from '../features/products/pages/Shop';
import ProductDetails from '../features/products/pages/ProductDetails';
import Cart from '../features/cart/pages/Cart';
import Login from '../features/auth/pages/Login';
import Profile from '../features/auth/pages/Profile';
import Orders from '../features/orders/pages/Orders';
import Checkout from '../features/orders/pages/Checkout';
import OrderSuccess from '../features/orders/pages/OrderSuccess';

// Admin Pages
import AdminOverview from '../features/admin/pages/AdminOverview';
import AdminProducts from '../features/admin/pages/AdminProducts';
import AddProduct from '../features/admin/pages/AddProduct';
import AdminOrders from '../features/admin/pages/AdminOrders';
import AdminUsers from '../features/admin/pages/AdminUsers';

const router = createBrowserRouter([
    {
        path: '/',
        element: <UserLayout />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/about', element: <About /> },
            { path: '/contact', element: <Contact /> },
            { path: '/shop', element: <Shop /> },
            { path: '/product/:id', element: <ProductDetails /> },
            { path: '/cart', element: <Cart /> },
            { path: '/login', element: <Login /> },
            {
                element: <ProtectedRoute />,
                children: [
                    { path: '/checkout', element: <Checkout /> },
                    { path: '/order-success', element: <OrderSuccess /> },
                    { path: '/profile', element: <Profile /> },
                    { path: '/orders', element: <Orders /> },
                ],
            },
        ],
    },
    {
        path: '/admin',
        element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]} />,
        children: [
            {
                element: <AdminLayout />,
                children: [
                    { index: true, element: <AdminOverview /> },
                    { path: 'products', element: <AdminProducts /> },
                    { path: 'products/add', element: <AddProduct /> }, // 👈 New Route
                    { path: 'orders', element: <AdminOrders /> },
                    { path: 'users', element: <AdminUsers /> },
                ],
            },
        ],
    },
]);

export default router;
