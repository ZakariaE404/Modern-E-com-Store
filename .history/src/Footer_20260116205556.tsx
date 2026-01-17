const Footer = () => {
    const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const emailInput = form.elements.namedItem('email') as HTMLInputElement;
        console.log('Subscribed email:', emailInput.value);
        form.reset();
    };

    return (
        <footer className="bg-black text-white">
            {/* Newsletter Section */}
            <div className="py-16 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide">
                        اشترك في رسائلنا الإلكترونية
                    </h2>
                    <p className="text-gray-400 mb-8 text-lg">
                        كن أول من يعرف عن المجموعات الجديدة والعروض الحصرية.
                    </p>

                    <form onSubmit={handleSubscribe} className="max-w-xl mx-auto">
                        <div className="relative group">
                            <input
                                type="email"
                                name="email"
                                placeholder="البريد الإلكتروني"
                                required
                                dir="rtl"
                                className="w-full px-6 py-4 bg-transparent border border-gray-600 text-white placeholder-gray-500 
                       focus:outline-none focus:border-white focus:ring-1 focus:ring-white
                       transition-all duration-300 pr-6 pl-14 hover:border-gray-400"
                            />
                            <button
                                type="submit"
                                className="absolute left-0 top-0 bottom-0 px-4 text-white hover:bg-white hover:text-black 
                       transition-all duration-300 flex items-center justify-center group-hover:pl-6"
                                aria-label="اشترك"
                            >
                                <svg
                                    className="w-6 h-6 transform transition-transform group-hover:-translate-x-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M10 5l-7 7m0 0l7 7m-7-7h14"
                                    />
                                </svg>
                            </button>
                        </div>
                    </form>

                    <div className="flex justify-center items-center gap-8 mt-16 flex-wrap">
                        <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-xs font-bold">جودة</div>
                                <div className="text-xs font-bold">ممتازة</div>
                            </div>
                        </div>
                        <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-xs font-bold">إرجاع</div>
                                <div className="text-xs font-bold">الأموال</div>
                            </div>
                        </div>
                        <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-xs font-bold">الدفع</div>
                                <div className="text-xs font-bold">عند التسليم</div>
                            </div>
                        </div>
                        <div className="w-20 h-20 border-2 border-white rounded-full flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-xs font-bold">شحن</div>
                                <div className="text-xs font-bold">مجاني</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800 py-6 px-4">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                            سياسة الخصوصية
                        </a>
                    </div>
                    <p className="text-gray-400 text-sm">
                        © 2025، Winter Zone Shop
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;