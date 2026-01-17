
import { useState, useEffect, type SetStateAction } from 'react';
import cover1 from './assets/cover1.jpg';
import cover2 from './assets/cover2.jpg';
import product from './assets/hoody-example.png';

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
            name: "منتج ممتاز",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            image: product
        },
        {
            id: 2,
            name: "منتج ممتاز",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            image: product
        },
        {
            id: 3,
            name: "منتج ممتاز",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            image: product
        },
        {
            id: 4,
            name: "منتج ممتاز",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            image: product
        },
        {
            id: 5,
            name: "منتج ممتاز",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            image: product
        },
        {
            id: 6,
            name: "منتج ممتاز",
            price: 99.99,
            originalPrice: 149.99,
            discount: 33,
            image: product
        }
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

    const goToSlide = (index: SetStateAction<number>) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    return (
        <>
            {/* Hero Section */}
            <div className="relative w-full h-[600px] overflow-hidden bg-gray-900">
                {/* Slides */}
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        {/* Background Image with Overlay */}
                        <div className="absolute inset-0">
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60" />
                        </div>

                        {/* Content */}
                        <div className="relative h-full flex items-center justify-center px-4">
                            <div className="text-center max-w-4xl">
                                <h1
                                    className={`text-5xl md:text-7xl font-bold text-white mb-6 transition-all duration-700 delay-300 ${index === currentIndex
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-8 opacity-0'
                                        }`}
                                    style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
                                >
                                    {slide.title}
                                </h1>
                                <p
                                    className={`text-xl md:text-2xl text-white/90 mb-8 transition-all duration-700 delay-500 ${index === currentIndex
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-8 opacity-0'
                                        }`}
                                    style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}
                                >
                                    {slide.subtitle}
                                </p>
                                <button
                                    className={`bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg ${index === currentIndex
                                        ? 'translate-y-0 opacity-100 delay-700'
                                        : 'translate-y-8 opacity-0'
                                        }`}
                                >
                                    تسوق الآن
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Navigation Arrows */}
                <button
                    onClick={goToPrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
                    aria-label="الشريحة السابقة"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <button
                    onClick={goToNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
                    aria-label="الشريحة التالية"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>

                {/* Dots Navigation */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className="group relative"
                            aria-label={`اذهب إلى الشريحة ${index + 1}`}
                        >
                            <div
                                className={`w-12 h-1 rounded-full transition-all duration-300 ${currentIndex === index
                                    ? 'bg-white'
                                    : 'bg-white/40 group-hover:bg-white/60'
                                    }`}
                            />
                        </button>
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 right-8 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
                    </div>
                </div>
            </div>

            {/* Products Section */}
            <section className="py-16 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-3">المنتجات المميزة</h2>
                        <p className="text-gray-600">اكتشف مجموعتنا الحصرية</p>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                            >
                                {/* Image Container */}
                                <div className="relative overflow-hidden bg-gray-50">
                                    {/* Discount Badge */}
                                    <div className="absolute top-3 right-3 z-10 bg-black text-white px-3 py-1 text-sm font-semibold rounded-full">
                                        -{product.discount}%
                                    </div>

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                {/* Product Info */}
                                <div className="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                                    {/* شارة الخصم - اختيارية */}
                                    {product.discount && (
                                        <span className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                            خصم {product.discount}%
                                        </span>
                                    )}

                                    {/* مساحة الصورة (بافتراض وجودها) */}
                                    <div className="aspect-square bg-gray-50 overflow-hidden relative">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        {/* زر المفضلة السريع */}
                                        <button className="absolute top-3 left-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                        </button>
                                    </div>

                                    <div className="p-5">
                                        {/* التصنيف أو الماركة */}
                                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-medium">
                                            {product.category || 'تصنيف عام'}
                                        </p>

                                        <h3 className="text-md font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-black transition-colors">
                                            {product.name}
                                        </h3>

                                        {/* نظام التقييم (يعزز التحويل) */}
                                        <div className="flex items-center gap-1 mb-3">
                                            <div className="flex text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} className={`w-3.5 h-3.5 ${i < product.rating ? 'fill-current' : 'text-gray-200'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                                ))}
                                            </div>
                                            <span className="text-xs text-gray-400">(4.5)</span>
                                        </div>

                                        {/* السعر بتنسيق أوضح */}
                                        <div className="flex items-baseline gap-2 mb-5">
                                            <span className="text-2xl font-black text-gray-900">
                                                ${product.price}
                                            </span>
                                            {product.originalPrice && (
                                                <span className="text-sm text-gray-400 line-through decoration-red-400/50">
                                                    ${product.originalPrice}
                                                </span>
                                            )}
                                        </div>

                                        {/* زر الإضافة للسلة - بتأثير تفاعلي */}
                                        <button className="w-full relative flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl font-bold overflow-hidden hover:bg-gray-800 active:scale-[0.98] transition-all group/btn">
                                            <svg className="w-5 h-5 group-hover/btn:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                                            <span>أضف إلى السلة</span>
                                        </button>
                                    </div>
                                </div>
                        ))}
                            </div>
                </div>
            </section>
            {/* Social Media Section */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-3">تواصل معنا</h2>
                        <p className="text-gray-600">تابعنا على وسائل التواصل الاجتماعي للحصول على التحديثات والعروض الحصرية</p>
                    </div>

                    {/* Social Links Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {/* Facebook */}

                        <a href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">فيسبوك</h3>
                                <p className="text-gray-600 text-sm">أعجب بصفحتنا للحصول على التحديثات اليومية</p>
                            </div>
                        </a>

                        {/* Instagram */}

                        <a href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">إنستغرام</h3>
                                <p className="text-gray-600 text-sm">تابع للإلهام الأسلوبي</p>
                            </div>
                        </a>

                        {/* WhatsApp */}

                        <a href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">واتساب</h3>
                                <p className="text-gray-600 text-sm">تحدث معنا مباشرة</p>
                            </div>
                        </a>
                    </div>
                </div >
            </section >
        </>
    );
};

export default HomePage;