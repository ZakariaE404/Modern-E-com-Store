import { useEffect, useState } from "react";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = (isMenuOpen || isCartOpen) ? 'hidden' : 'unset';
    }, [isMenuOpen, isCartOpen]);

    return (
        <>
            {/* Top Bar - نصوص بيضاء واضحة */}
            <div className="bg-red-600 text-white py-2 px-4 relative z-50">
                <p className="text-[10px] md:text-xs font-bold text-center flex items-center justify-center gap-4 tracking-widest uppercase">
                    <span className="flex items-center gap-1"><i className="fas fa-truck"></i> توصيل مجاني</span>
                    <span className="opacity-30">|</span>
                    <span className="flex items-center gap-1"><i className="fas fa-shield-alt"></i> ضمان الجودة</span>
                    <span className="opacity-30">|</span>
                    <span className="italic">الدفع عند الاستلام</span>
                </p>
            </div>

            <header
                className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
                        ? "bg-black/90 backdrop-blur-md py-3 shadow-2xl"
                        : "bg-gray-900 py-5"
                    } text-white`} // أضفنا text-white هنا ليعم جميع النصوص
            >
                <div className="container mx-auto px-4 md:px-8">
                    <nav className="flex justify-between items-center">

                        {/* Left Side: Icons - أيقونات بيضاء */}
                        <div className="flex items-center gap-3 md:gap-6 flex-1 justify-start">
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="relative p-2 hover:bg-white/10 rounded-full transition-all group text-white"
                            >
                                <i className="fas fa-shopping-bag text-xl"></i>
                                <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-gray-900">
                                    0
                                </span>
                            </button>

                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="p-2 hover:bg-white/10 rounded-full transition-all hidden md:block text-white"
                            >
                                <i className={`fas ${isSearchOpen ? 'fa-times' : 'fa-search'} text-lg`}></i>
                            </button>
                        </div>

                        {/* Center: Desktop Nav - نصوص رمادية فاتحة تتحول للأبيض عند التمرير */}
                        <div className="hidden md:flex items-center gap-10">
                            <a href="#contact" className="text-sm font-bold text-gray-300 hover:text-white transition-colors tracking-wide">اتصل بنا</a>
                            <a href="#products" className="text-sm font-bold text-gray-300 hover:text-white transition-colors tracking-wide">منتجاتنا</a>
                            <a href="/" className="text-sm font-bold text-white border-b-2 border-red-500 pb-1">الرئيسية</a>
                        </div>

                        {/* Right Side: Logo & Mobile Menu */}
                        <div className="flex items-center gap-4 flex-1 justify-end">
                            <div className="text-right group cursor-pointer">
                                <h1 className="text-xl md:text-2xl font-black tracking-tighter leading-none text-white">
                                    WINTER<span className="text-red-500">ZONE</span>
                                </h1>
                                <p className="text-[8px] text-gray-400 tracking-[0.3em] uppercase font-bold">Concept Store</p>
                            </div>

                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className="md:hidden p-2 text-2xl text-white hover:text-red-500 transition-colors"
                            >
                                <i className="fas fa-bars-staggered"></i>
                            </button>
                        </div>
                    </nav>

                    {/* Search Bar - خلفية غامقة مع نص أبيض */}
                    <div className={`absolute left-0 w-full bg-gray-900 border-b border-white/10 transition-all duration-500 ease-in-out overflow-hidden ${isSearchOpen ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="container mx-auto px-4 py-4">
                            <div className="relative max-w-3xl mx-auto">
                                <input
                                    type="text"
                                    placeholder="ما الذي تبحث عنه؟"
                                    className="w-full bg-transparent border-b-2 border-white/20 py-2 text-xl text-center text-white focus:border-red-500 outline-none transition-colors placeholder-gray-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu - الخلفية بيضاء لذا نستخدم نصوص سوداء هنا للتباين */}
            <aside className={`fixed inset-0 z-[60] transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
                <div className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsMenuOpen(false)} />
                <div className={`absolute right-0 top-0 h-full w-[300px] bg-white text-black transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="p-8 flex flex-col h-full">
                        <button onClick={() => setIsMenuOpen(false)} className="self-start text-2xl text-black mb-12">
                            <i className="fas fa-times"></i>
                        </button>
                        <nav className="space-y-6 text-right">
                            <a href="#" className="block text-3xl font-black text-black hover:text-red-600 transition-colors">الرئيسية</a>
                            <a href="#" className="block text-3xl font-black text-black hover:text-red-600 transition-colors">منتجاتنا</a>
                            <a href="#" className="block text-3xl font-black text-black hover:text-red-600 transition-colors">اتصل بنا</a>
                        </nav>
                    </div>
                </div>
            </aside>

            {/* Cart Drawer - الخلفية بيضاء نستخدم نصوص سوداء */}
            <aside className={`fixed inset-0 z-[60] transition-all duration-500 ${isCartOpen ? 'visible' : 'invisible'}`}>
                <div className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsCartOpen(false)} />
                <div className={`absolute left-0 top-0 h-full w-full md:w-[400px] bg-white text-black transition-transform duration-500 ${isCartOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="flex flex-col h-full">
                        <div className="p-6 border-b flex justify-between items-center">
                            <span className="font-black text-xl text-black">سلة التسوق</span>
                            <button onClick={() => setIsCartOpen(false)} className="text-xl text-black">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center p-8">
                            <i className="fas fa-shopping-bag text-5xl text-gray-200 mb-4"></i>
                            <p className="text-gray-500 font-bold">السلة فارغة</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Navbar;