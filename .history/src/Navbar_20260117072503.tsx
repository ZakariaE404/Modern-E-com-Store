import { useEffect, useState } from "react";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // تغيير شكل النافبار عند التمرير
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // منع التمرير عند فتح القوائم
    useEffect(() => {
        document.body.style.overflow = (isMenuOpen || isCartOpen) ? 'hidden' : 'unset';
    }, [isMenuOpen, isCartOpen]);

    return (
        <>
            {/* Top Bar - تحسين الخط والألوان */}
            <div className="bg-black text-white py-2 px-4 border-b border-white/10 relative z-50">
                <p className="text-[10px] md:text-xs font-bold text-center flex items-center justify-center gap-4 tracking-widest uppercase">
                    <span className="flex items-center gap-1"><i className="fas fa-truck text-red-500"></i> توصيل مجاني</span>
                    <span className="hidden md:inline text-white/30">|</span>
                    <span className="flex items-center gap-1"><i className="fas fa-shield-alt text-red-500"></i> ضمان الجودة</span>
                    <span className="hidden md:inline text-white/30">|</span>
                    <span className="flex items-center gap-1 text-red-500 italic">الدفع عند الاستلام</span>
                </p>
            </div>

            <header
                className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
                        ? "bg-black/80 backdrop-blur-md py-2 shadow-xl"
                        : "bg-gray-900 py-4"
                    }`}
            >
                <div className="container mx-auto px-4 md:px-8">
                    <nav className="flex justify-between items-center">

                        {/* Left Side: Icons & Cart */}
                        <div className="flex items-center gap-2 md:gap-5 flex-1 justify-start">
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="relative p-2 hover:bg-white/10 rounded-full transition-all group"
                            >
                                <i className="fas fa-shopping-bag text-xl"></i>
                                <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-gray-900 animate-bounce">
                                    0
                                </span>
                            </button>

                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="p-2 hover:bg-white/10 rounded-full transition-all hidden md:block"
                            >
                                <i className={`fas ${isSearchOpen ? 'fa-times' : 'fa-search'} text-lg`}></i>
                            </button>
                        </div>

                        {/* Center: Desktop Nav - روابط أكثر أناقة */}
                        <div className="hidden md:flex items-center gap-10">
                            <a href="#contact" className="text-sm font-bold hover:text-red-500 transition-colors tracking-wide">اتصل بنا</a>
                            <a href="#products" className="text-sm font-bold hover:text-red-500 transition-colors tracking-wide">منتجاتنا</a>
                            <a href="/" className="text-sm font-bold text-red-500 border-b-2 border-red-500 pb-1">الرئيسية</a>
                        </div>

                        {/* Right Side: Logo & Mobile Menu */}
                        <div className="flex items-center gap-4 flex-1 justify-end">
                            <div className="text-right group cursor-pointer">
                                <h1 className="text-xl md:text-2xl font-black tracking-tighter leading-none group-hover:text-red-500 transition-colors">
                                    WINTER<span className="text-red-600">ZONE</span>
                                </h1>
                                <p className="text-[8px] text-gray-400 tracking-[0.3em] uppercase font-bold">Concept Store</p>
                            </div>

                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className="md:hidden p-2 text-2xl hover:text-red-500 transition-colors"
                            >
                                <i className="fas fa-bars-staggered"></i>
                            </button>
                        </div>
                    </nav>

                    {/* Search Bar - تحسين التصميم */}
                    <div className={`absolute left-0 w-full bg-black/95 border-b border-white/10 transition-all duration-500 ease-in-out overflow-hidden ${isSearchOpen ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="container mx-auto px-4 py-4">
                            <div className="relative max-w-3xl mx-auto">
                                <input
                                    type="text"
                                    placeholder="ما الذي تبحث عنه؟"
                                    className="w-full bg-transparent border-b-2 border-white/20 py-2 text-xl text-center focus:border-red-500 outline-none transition-colors"
                                />
                                <i className="fas fa-search absolute right-0 top-3 text-gray-500"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu - Drawer من اليمين */}
            <aside className={`fixed inset-0 z-[60] transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
                <div className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)} />
                <div className={`absolute right-0 top-0 h-full w-[300px] bg-white text-black transition-transform duration-500 ease-quintic ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="p-8 flex flex-col h-full">
                        <button onClick={() => setIsMenuOpen(false)} className="self-start text-2xl hover:rotate-90 transition-transform duration-300 mb-12">
                            <i className="fas fa-times"></i>
                        </button>
                        <nav className="space-y-6 text-right">
                            {['الرئيسية', 'منتجاتنا', 'عن المتجر', 'اتصل بنا'].map((item, i) => (
                                <a key={i} href="#" className="block text-3xl font-black hover:text-red-600 transition-colors">
                                    {item}
                                </a>
                            ))}
                        </nav>
                        <div className="mt-auto border-t pt-8">
                            <p className="text-sm font-bold text-gray-400 mb-4">تابعنا</p>
                            <div className="flex gap-4 justify-end">
                                <i className="fab fa-instagram text-2xl"></i>
                                <i className="fab fa-facebook text-2xl"></i>
                                <i className="fab fa-whatsapp text-2xl"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Cart Drawer - Drawer من اليسار */}
            <aside className={`fixed inset-0 z-[60] transition-all duration-500 ${isCartOpen ? 'visible' : 'invisible'}`}>
                <div className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsCartOpen(false)} />
                <div className={`absolute left-0 top-0 h-full w-full md:w-[400px] bg-white text-black transition-transform duration-500 ${isCartOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="flex flex-col h-full">
                        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                            <span className="font-black text-xl">سلة التسوق (0)</span>
                            <button onClick={() => setIsCartOpen(false)} className="text-xl hover:text-red-500 transition-colors">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center text-gray-400">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-shopping-bag text-3xl opacity-20"></i>
                            </div>
                            <p className="font-bold text-lg">سلتك فارغة حالياً</p>
                            <button onClick={() => setIsCartOpen(false)} className="mt-6 bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-red-600 transition-colors">
                                ابدأ التسوق
                            </button>
                        </div>

                        <div className="p-6 border-t bg-gray-50">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-2xl font-black">$0.00</span>
                                <span className="font-bold text-gray-500">المجموع الأساسي:</span>
                            </div>
                            <button className="w-full bg-black text-white py-4 rounded-xl font-black text-lg hover:bg-red-600 transition-all active:scale-[0.98]">
                                إتمام الطلب
                            </button>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Navbar;