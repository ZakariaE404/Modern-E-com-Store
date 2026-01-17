import { useState, useEffect } from 'react';
import cover1 from './assets/cover1.jpg';
import cover2 from './assets/cover2.jpg';
import productImg from './assets/hoody-example.png';

const HomePage = () => {
    const slides = [
        {
            image: cover1,
            title: "اكتشف أسلوبك",
            subtitle: "مجموعة ممتازة مختارة خصيصاً لك"
        },
        {
            image: cover2,
            title: "الوافدون الجدد",
            subtitle: "تصاميم جديدة تعرف الأناقة الحديثة"
        }
    ];

    const products = [
        {
            id: 1,
            name: "هودي قطني عصري",
            category: "ملابس رجالية",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            rating: 5,
            image: productImg
        },
        {
            id: 2,
            name: "قميص كلاسيكي",
            category: "ملابس رجالية",
            price: 75.00,
            originalPrice: 100.00,
            discount: 25,
            rating: 4,
            image: productImg
        },
        // كرر المنتجات كما تحب...
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, slides.length]);

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAutoPlaying(false);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setIsAutoPlaying(false);
    };

    return (
        <div className="min-h-screen bg-white" dir="rtl">
            {/* Hero Section */}
            {/* Hero Section */}
            <div className="relative w-full h-[600px] md:h-[750px] bg-black overflow-hidden">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                            }`}
                    >
                        {/* Background Image with Zoom Effect */}
                        <div className="absolute inset-0">
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className={`w-full h-full object-cover transition-transform duration-[5000ms] ${index === currentIndex ? 'scale-110' : 'scale-100'
                                    }`}
                            />
                            {/* Overlay: تدرج لوني أعمق لضمان وضوح النص */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>

                        {/* Content Container */}
                        <div className="relative h-full container mx-auto px-8 md:px-24 flex items-center">
                            <div className="max-w-3xl text-right">
                                {/* Badge */}
                                <div className={`inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full mb-6 transition-all duration-700 delay-300 ${index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                    }`}>
                                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                                    <span className="text-xs font-black uppercase tracking-[0.2em]">Winter Collection 2024</span>
                                </div>

                                {/* Title */}
                                <h1 className={`text-5xl md:text-8xl font-black text-white leading-[1.1] mb-6 transition-all duration-1000 delay-500 ${index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                    }`}>
                                    {slide.title.split(' ').map((word, i) => (
                                        <span key={i} className={i === 1 ? "text-red-600" : ""}>{word} </span>
                                    ))}
                                </h1>

                                {/* Subtitle */}
                                <p className={`text-lg md:text-2xl text-gray-300 mb-10 max-w-xl transition-all duration-1000 delay-700 ${index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                    }`}>
                                    {slide.subtitle}
                                </p>

                                {/* Buttons */}
                                <div className={`flex flex-wrap gap-4 transition-all duration-1000 delay-1000 ${index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                    }`}>
                                    <button className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded-full font-black text-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] flex items-center gap-3">
                                        تسوق الآن
                                        <i className="fas fa-arrow-left text-sm"></i>
                                    </button>
                                    <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 px-12 py-4 rounded-full font-black text-lg transition-all">
                                        رؤية المزيد
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Navigation Arrows - تظهر عند التحويم فقط */}
                <div className="absolute inset-0 flex items-center justify-between px-4 z-20 pointer-events-none">
                    <button
                        onClick={goToPrevious}
                        className="w-14 h-14 rounded-full bg-white/5 hover:bg-red-600 text-white border border-white/10 flex items-center justify-center transition-all pointer-events-auto backdrop-blur-sm group"
                    >
                        <i className="fas fa-chevron-right group-hover:scale-125 transition-transform"></i>
                    </button>
                    <button
                        onClick={goToNext}
                        className="w-14 h-14 rounded-full bg-white/5 hover:bg-red-600 text-white border border-white/10 flex items-center justify-center transition-all pointer-events-auto backdrop-blur-sm group"
                    >
                        <i className="fas fa-chevron-left group-hover:scale-125 transition-transform"></i>
                    </button>
                </div>

                {/* Progress Bar Indicators */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className="group relative py-4"
                        >
                            <div className={`h-1 transition-all duration-500 rounded-full ${currentIndex === i ? 'w-16 bg-red-600' : 'w-8 bg-white/30 group-hover:bg-white/60'
                                }`} />
                        </button>
                    ))}
                </div>

                {/* Vertical Socials Sidebar (Optional Decorative) */}
                <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-6 text-white/40 z-20">
                    <a href="#" className="hover:text-red-500 transition-colors rotate-90 mb-8 font-bold tracking-widest text-xs uppercase">Instagram</a>
                    <a href="#" className="hover:text-red-500 transition-colors rotate-90 mb-8 font-bold tracking-widest text-xs uppercase">Facebook</a>
                </div>
            </div>

            {/* Products Section */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4 cursor-pointer">
                    <div className="text-right">
                        <span className="text-red-500 font-bold tracking-widest uppercase text-sm">عروض حصرية</span>
                        <h2 className="text-4xl font-black text-gray-900 mt-2">المنتجات المميزة</h2>
                    </div>
                    <button className="text-gray-900 font-bold border-b-2 border-black pb-1 hover:text-gray-600 transition-colors">
                        عرض الكل
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 cursor-pointer">
                    {products.map((product) => (
                        <div key={product.id} className="group relative bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                            {/* Image Part */}
                            <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                                {product.discount && (
                                    <span className="absolute top-4 right-4 z-10 bg-red-600 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg">
                                        خصم {product.discount}%
                                    </span>
                                )}
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Quick Actions */}
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                    <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-black hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Content Part */}
                            <div className="p-6">
                                <p className="text-xs text-gray-400 font-bold mb-1 uppercase tracking-tighter">{product.category}</p>
                                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
                                    {product.name}
                                </h3>

                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} className={`w-3 h-3 ${i < product.rating ? 'fill-yellow-400' : 'fill-gray-200'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-black text-gray-900">${product.price}</span>
                                        <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                                    </div>
                                    <button className="bg-black text-white p-3 rounded-2xl hover:bg-gray-800 transition-all active:scale-90">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Social Media Section */}
            <section className="py-24 bg-gray-50 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-black mb-12">كن جزءاً من مجتمعنا</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'إنستغرام', icon: 'M12 2.163...', color: 'hover:text-pink-600', label: '@yourstore' },
                            { name: 'واتساب', icon: 'M17.472...', color: 'hover:text-green-600', label: 'تواصل مباشر' },
                            { name: 'فيسبوك', icon: 'M24 12.073...', color: 'hover:text-blue-600', label: 'تابع عروضنا' }
                        ].map((social, i) => (
                            <a key={i} href="#" className="bg-white p-10 rounded-3xl border border-gray-100 hover:shadow-xl transition-all group">
                                <div className={`w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform ${social.color}`}>
                                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d={social.icon} /></svg>
                                </div>
                                <h3 className="font-bold text-xl mb-1">{social.name}</h3>
                                <p className="text-gray-400">{social.label}</p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;