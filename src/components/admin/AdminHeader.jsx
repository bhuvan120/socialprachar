import React from 'react';
import { Bell, Search, Menu, User } from 'lucide-react';

const AdminHeader = ({ onSidebarToggle }) => {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">

            {/* Left: Mobile Menu & Search */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onSidebarToggle}
                    className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                    <Menu size={24} />
                </button>

                <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-64 lg:w-96 focus-within:ring-2 focus-within:ring-primary/20">
                    <Search size={18} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products, orders, customers..."
                        className="bg-transparent border-none outline-none text-sm w-full text-gray-700 placeholder-gray-400"
                    />
                </div>
            </div>

            {/* Right: Actions & Profile */}
            <div className="flex items-center gap-4">
                {/* Notifications */}
                <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                {/* Vertical Divider */}
                <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

                {/* Profile Dropdown (Simplified) */}
                <div className="flex items-center gap-3 cursor-pointer p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <User size={16} />
                    </div>
                    <div className="hidden sm:block text-left">
                        <p className="text-sm font-semibold text-gray-800 leading-none">Admin User</p>
                        <p className="text-xs text-gray-500 mt-1">Super Admin</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
