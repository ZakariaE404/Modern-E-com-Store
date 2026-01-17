import React, { useState, useEffect } from 'react';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Prevent scrolling when a modal is open
    useEffect(() => {
        if (isMenuOpen || isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen, isCartOpen]);

    return (
        <>
            <header className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white shadow-2xl sticky top-0 z-40">
                <div className="container mx-auto px-4">
                    {/* Top Bar */}
                    <div className="text-center py-3 border-b border-gray-800">
                        <p className="text-xs md:text-sm font-medium flex items-center justify-center gap-2 flex-wrap">
                            <i className="fas fa-shipping-fast text-red-500"></i>
                            <span>التوصيل بالمجان والدفع عند الاستلام</span>
                            <span className="text-red-500 font-bold">| منتجاتنا مضمونة</span>
                            <i className="fas fa-check-circle text-green-500"></i>
                        </p>
                    </div>

                    <nav className="flex justify-between items-center py-4">
                        {/* Right Side: Logo & Menu Button */}
                        <div className="flex items-center gap-4 flex-row-reverse">
                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className="md:hidden text-2xl hover:text-red-500 transition-colors"
                            >
                                <i className="fas fa-bars"></i>
                            </button>

                            <div className="flex items-center gap-3 cursor-pointer group flex-row-reverse">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                                    <i className="fas fa-store text-xl"></i>
                                </div>
                                <div className="hidden md:block text-right">
                                    <h1 className="text-lg font-bold tracking-tight">Winter Zone</h1>
                                    <p className="text-[10px] text-gray-400 uppercase">Premium Store</p>
                                </div>
                            </div>
                        </div>

                        {/* Center: Desktop Nav */}
                        <div className="hidden md:flex items-center gap-8 font-medium">
                            <a href="#contact" className="relative py-5 hover:text-red-500 transition flex items-center gap-2 flex-row-reverse group">
                                <span>اتصل بنا</span>
                                <i className="fas fa-phone text-xs"></i>
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 ease-out group-hover:w-full"></span>
                            </a>
                            <a href="#wholesale" className="relative py-5 hover:text-red-500 transition flex items-center gap-2 flex-row-reverse group">
                                <span>منتجاتنا </span>
                                <i className="fas fa-boxes text-xs"></i>
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 ease-out group-hover:w-full"></span>
                            </a>
                            <a href="#" className="relative py-5 text-red-500 flex items-center gap-2 flex-row-reverse group">
                                <span>الرئيسية</span>
                                <i className="fas fa-home text-xs"></i>
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500"></span>
                            </a>
                        </div>

                        {/* Left Side: Icons */}
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="hover:text-red-500 transition-colors text-lg"
                            >
                                <i className="fas fa-search"></i>
                            </button>
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="relative group p-2"
                            >
                                <i className="fas fa-shopping-cart text-xl group-hover:scale-110 transition-transform"></i>
                                <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-black font-bold">0</span>
                            </button>
                        </div>
                    </nav>

                    {/* Smooth Search Bar Toggle */}
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isSearchOpen ? 'max-h-20 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
                        <div className="relative max-w-2xl mx-auto">
                            <input
                                type="text"
                                placeholder="البحث عن منتج..."
                                className="w-full px-6 py-2 rounded-full bg-gray-800 border border-gray-700 focus:border-red-500 focus:outline-none text-white text-right placeholder-gray-500"
                            />
                        </div>
                    </div>
                </div>
            </header>

            {/* MOBILE SIDEBAR (LEFT SIDE) */}
            <div className={`fixed inset-0 z-50 transition-visibility duration-300 ${isMenuOpen ? 'visible' : 'invisible'}`}>
                {/* Background Overlay */}
                <div
                    className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsMenuOpen(false)}
                ></div>

                {/* Sidebar Content (Sliding from Left) */}
                <div className={`absolute left-0 top-0 h-full w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-out flex flex-col ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <button onClick={() => setIsMenuOpen(false)} className="text-2xl text-gray-400 hover:text-red-500 transition-colors">
                            <i className="fas fa-times"></i>
                        </button>
                        <span className="font-bold text-gray-900">القائمة</span>
                    </div>

                    <nav className="p-4 space-y-2">
                        <a href="#" className="flex items-center justify-end gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors text-gray-700 font-bold">
                            <span>الصفحة الرئيسية</span>
                            <i className="fas fa-home text-red-500"></i>
                        </a>
                        <a href="#wholesale" className="flex items-center justify-end gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors text-gray-700 font-bold">
                            <span>شراء بالجملة</span>
                            <i className="fas fa-boxes text-red-500"></i>
                        </a>
                        <a href="#contact" className="flex items-center justify-end gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors text-gray-700 font-bold">
                            <span>اتصل بنا</span>
                            <i className="fas fa-phone text-red-500"></i>
                        </a>
                    </nav>

                    <div className="mt-auto p-6 bg-gray-50 text-center">
                        <p className="text-xs text-gray-400">Winter Zone © 2024</p>
                    </div>
                </div>
            </div>

            {/* CART MODAL (SMOOTH FADE) */}
            <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
                <div className={`relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-hidden transition-transform duration-300 ${isCartOpen ? 'scale-100' : 'scale-95'}`}>
                    {/* Cart Content... (Same as before but with overflow-y-auto on the body) */}
                    <div className="p-6 bg-red-600 text-white flex justify-between items-center">
                        <button onClick={() => setIsCartOpen(false)}><i className="fas fa-times"></i></button>
                        <h2 className="font-bold">سلة التسوق</h2>
                    </div>
                    <div className="p-8 text-center text-gray-400">
                        <i className="fas fa-shopping-basket text-5xl mb-4 block opacity-20"></i>
                        السلة فارغة حالياً
                    </div>
                </div>
            </div>
        </>
    );
}

export default Header;