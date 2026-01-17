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
            <div className="relative w-full h-[500px] md:h-[650px] overflow-hidden bg-gray-900">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <div className="absolute inset-0">
                            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent" />
                        </div>

                        <div className="relative h-full flex items-center px-8 md:px-24">
                            <div className="max-w-2xl text-right">
                                <h1 className={`text-4xl md:text-6xl font-black text-white mb-4 transition-all duration-700 ${index === currentIndex ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                                    {slide.title}
                                </h1>
                                <p className={`text-lg md:text-xl text-white/80 mb-8 transition-all duration-700 delay-200 ${index === currentIndex ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                                    {slide.subtitle}
                                </p>
                                <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-2xl">
                                    تسوق الآن
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Slider Controls */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                    {slides.map((_, i) => (
                        <button key={i} onClick={() => setCurrentIndex(i)} className={`h-1.5 rounded-full transition-all ${currentIndex === i ? 'w-8 bg-white' : 'w-2 bg-white/40'}`} />
                    ))}
                </div>
            </div>

            {/* Products Section */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div className="text-right">
                        <span className="text-red-500 font-bold tracking-widest uppercase text-sm">عروض حصرية</span>
                        <h2 className="text-4xl font-black text-gray-900 mt-2">المنتجات المميزة</h2>
                    </div>
                    <button className="text-gray-900 font-bold border-b-2 border-black pb-1 hover:text-gray-600 transition-colors">
                        عرض الكل
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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