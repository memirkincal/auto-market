
import { Outlet, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut, FolderTree, Tag } from "lucide-react";

const AdminLayout = () => {
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800";
    };

    return (
        <div className="flex h-screen bg-slate-100">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                        Admin Panel
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/admin/dashboard" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/dashboard')}`}>
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <Link to="/admin/products" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/products')}`}>
                        <Package size={20} />
                        <span>Ürünler</span>
                    </Link>
                    <Link to="/admin/categories" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/categories')}`}>
                        <FolderTree size={20} />
                        <span>Kategoriler</span>
                    </Link>
                    <Link to="/admin/brands" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/brands')}`}>
                        <Tag size={20} />
                        <span>Markalar</span>
                    </Link>
                    <Link to="/admin/orders" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/orders')}`}>
                        <ShoppingCart size={20} />
                        <span>Siparişler</span>
                    </Link>
                    <Link to="/admin/users" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/users')}`}>
                        <Users size={20} />
                        <span>Kullanıcılar</span>
                    </Link>
                    <Link to="/admin/settings" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/admin/settings')}`}>
                        <Settings size={20} />
                        <span>Ayarlar</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Link to="/" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                        <LogOut size={20} />
                        <span>Siteye Dön</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
