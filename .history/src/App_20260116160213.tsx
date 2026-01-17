
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import SocialProof from './components/SocialProof.tsx';
import Features from './components/Features.tsx';
import TemplateGallery from './components/TemplateGallery.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden">
            <Navbar />
            <main className="flex-grow">
                <Hero />
                <SocialProof />
                <section id="features">
                    <Features />
                </section>
                <section id="templates">
                    <TemplateGallery />
                </section>
                <section id="pricing" className="py-20 bg-slate-50 border-y border-slate-100">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Simple, Transparent Pricing</h2>
                        <p className="text-slate-600 mb-12 max-w-2xl mx-auto">Choose the plan that's right for your career stage.</p>
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                <h3 className="text-xl font-bold mb-2">Free</h3>
                                <div className="text-4xl font-extrabold mb-4">$0 <span className="text-lg font-normal text-slate-500">/mo</span></div>
                                <ul className="text-slate-600 space-y-3 mb-8 text-left">
                                    <li>✓ 1 Active Resume</li>
                                    <li>✓ Basic Templates</li>
                                    <li>✓ PDF Export</li>
                                    <li className="text-slate-400">✗ Cover Letter Builder</li>
                                </ul>
                                <button className="w-full py-3 px-6 rounded-lg border-2 border-slate-200 font-semibold hover:bg-slate-50 transition-colors">Get Started</button>
                            </div>
                            <div className="bg-indigo-600 p-8 rounded-2xl shadow-xl text-white transform scale-105">
                                <div className="absolute top-0 right-0 bg-yellow-400 text-indigo-900 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
                                <h3 className="text-xl font-bold mb-2">Pro</h3>
                                <div className="text-4xl font-extrabold mb-4">$12 <span className="text-lg font-normal text-indigo-200">/mo</span></div>
                                <ul className="text-indigo-100 space-y-3 mb-8 text-left">
                                    <li>✓ Unlimited Resumes</li>
                                    <li>✓ All Premium Templates</li>
                                    <li>✓ PDF & Word Export</li>
                                    <li>✓ Cover Letter Builder</li>
                                    <li>✓ AI Content Suggestions</li>
                                </ul>
                                <button className="w-full py-3 px-6 rounded-lg bg-white text-indigo-600 font-bold hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-900/20">Go Pro</button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default App;
