import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const AdminLayout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex">
            <aside className="w-64 bg-gray-800 p-6 flex flex-col">
                <h2 className="text-2xl font-bold mb-8 text-primary">Admin Panel</h2>
                <nav className="flex-1 space-y-4">
                    <Link to="/admin" className="block hover:text-primary transition">Dashboard</Link>
                    <Link to="/admin/products" className="block hover:text-primary transition">Products</Link>
                    <Link to="/admin/orders" className="block hover:text-primary transition">Orders</Link>
                    <Link to="/admin/users" className="block hover:text-primary transition">Users</Link>
                </nav>
                <div className="mt-auto space-y-4">
                    <Link to="/" className="block text-gray-400 hover:text-white transition">Exit to Shop</Link>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-400 hover:text-red-300 transition w-full text-left"
                    >
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
