import React, { useState } from 'react';
import { ShoppingCart, Zap, Shield, RotateCcw, Truck, Star, ChevronDown } from 'lucide-react';

const ProductPage = () => {
    const [selectedImage, setSelectedImage] = useState(0);

    const product = {
        name: "LuxeStream X-1: Ultra-Low Latency Wireless Audio",
        price: 349.00,
        originalPrice: 429.00,
        rating: 4.8,
        reviews: 1240,
        features: [
            { icon: <Zap size={18} />, label: "Battery Life", value: "40 Hours" },
            { icon: <Shield size={18} />, label: "Noise Cancellation", value: "Hybrid ANC" },
            { icon: <Zap size={18} />, label: "Connectivity", value: "Bluetooth 5.2" },
            { icon: <Zap size={18} />, label: "Latency", value: "20ms Mode" },
        ]
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans p-4 md:p-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* LEFT: Image Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-square bg-[#0a0a0a] rounded-xl overflow-hidden border border-red-900/20 group">
                        <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-red-600/20">
                            Premium Selection
                        </div>
                        <img
                            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"
                            alt="Headphones"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>

                    <div className="grid grid-cols-5 gap-3">
                        {[1, 2, 3, 4, 5].map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setSelectedImage(i)}
                                className={`aspect-square rounded-lg border-2 overflow-hidden transition-all ${selectedImage === i ? 'border-red-600 scale-95' : 'border-transparent opacity-50 hover:opacity-100'
                                    }`}
                            >
                                <img src={`https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&auto=format&fit=crop`} alt="thumb" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* RIGHT: Product Info */}
                <div className="flex flex-col space-y-6">
                    <header className="space-y-2">
                        <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
                        <div className="flex items-center gap-2 text-red-500">
                            <div className="flex italic">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />
                                ))}
                            </div>
                            <span className="text-gray-400 text-sm">{product.rating} ({product.reviews} reviews)</span>
                        </div>
                    </header>

                    <div className="flex items-baseline gap-4">
                        <span className="text-4xl font-light">${product.price.toFixed(2)}</span>
                        <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                        <span className="bg-red-950 text-red-500 text-xs font-bold px-2 py-1 rounded">-18%</span>
                    </div>

                    <p className="text-gray-400 leading-relaxed">
                        Engineered for audiophiles and gamers alike. Features custom 50mm beryllium drivers,
                        active hybrid noise cancellation, and a dedicated low-latency gaming mode.
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {product.features.map((f, i) => (
                            <div key={i} className="bg-[#0f0f0f] p-4 rounded-xl border border-white/5 flex items-center gap-3 hover:border-red-600/50 transition-colors">
                                <div className="text-red-600">{f.icon}</div>
                                <div>
                                    <p className="text-[10px] uppercase text-gray-500 tracking-wider">{f.label}</p>
                                    <p className="text-sm font-semibold">{f.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Buttons */}
                    <div className="space-y-3 pt-4">
                        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-red-600/20">
                            <ShoppingCart size={20} /> Add to Cart
                        </button>
                        <button className="w-full bg-white hover:bg-gray-200 text-black font-bold py-4 rounded-lg transition-all active:scale-95">
                            Buy It Now
                        </button>
                    </div>

                    {/* Trust Badges */}
                    <div className="flex justify-between py-4 border-t border-white/10 text-[10px] text-gray-400 uppercase tracking-widest">
                        <div className="flex items-center gap-2"><Truck size={14} /> Free Shipping</div>
                        <div className="flex items-center gap-2"><Shield size={14} /> 2-Year Warranty</div>
                        <div className="flex items-center gap-2"><RotateCcw size={14} /> 30-Day Returns</div>
                    </div>

                    {/* Accordions */}
                    <div className="divide-y divide-white/10 border-t border-white/10">
                        {['Product Specifications', "What's in the box?"].map((item, i) => (
                            <button key={i} className="w-full py-4 flex justify-between items-center group text-gray-300 hover:text-white">
                                <span className="text-sm font-medium">{item}</span>
                                <ChevronDown size={18} className="transition-transform group-hover:rotate-180" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;