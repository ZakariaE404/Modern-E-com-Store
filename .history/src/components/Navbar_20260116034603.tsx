
import React, { useState, useEffect } from 'react';
import { Menu, X, Briefcase, User, LogOut } from 'lucide-react';
import AuthModal from './AuthModal';
import { authProvider } from '../lib/auth';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check for existing session
    const currentUser = authProvider.getCurrentUser();
    if (currentUser) setUser(currentUser);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setShowAuthModal(true);
    setIsOpen(false);
  };

  const handleLogout = () => {
    authProvider.logout();
    setUser(null);
    setShowDropdown(false);
  };

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Templates', href: '#templates' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-[60] transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <div className="bg-indigo-600 p-2 rounded-lg">
                  <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-slate-900">CVGenius</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">
                  {link.name}
                </a>
              ))}
              
              <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                {user ? (
                  <div className="relative">
                    <button 
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition-all group"
                    >
                      <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-slate-700 font-bold">{user.name.split(' ')[0]}</span>
                    </button>
                    
                    {showDropdown && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-scaleUp">
                        <button className="w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                          <User className="w-4 h-4" /> My Profile
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <button 
                      onClick={() => openAuth('login')}
                      className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
                    >
                      Login
                    </button>
                    <button 
                      onClick={() => openAuth('signup')}
                      className="bg-white text-indigo-600 border border-indigo-200 px-5 py-2.5 rounded-full font-bold hover:bg-indigo-50 transition-all"
                    >
                      Sign Up
                    </button>
                  </>
                )}
                
                <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-indigo-700 hover:shadow-lg transition-all active:scale-95 shadow-md shadow-indigo-100">
                    Build My CV
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-indigo-600 p-2">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-4 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-lg font-medium text-slate-600 hover:text-indigo-600"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-4">
                {user ? (
                   <div className="flex flex-col gap-2">
                      <p className="text-slate-900 font-bold px-2">Welcome, {user.name}</p>
                      <button onClick={handleLogout} className="text-left px-2 text-red-500 font-medium">Logout</button>
                   </div>
                ) : (
                  <>
                    <button onClick={() => openAuth('login')} className="text-center text-slate-600 hover:text-indigo-600 font-medium py-2">Login</button>
                    <button onClick={() => openAuth('signup')} className="text-center text-slate-600 hover:text-indigo-600 font-medium py-2">Sign Up</button>
                  </>
                )}
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
                    Build My CV
                </button>
            </div>
          </div>
        )}
      </nav>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
        initialMode={authMode}
        onAuthSuccess={(u) => setUser(u)}
      />
    </>
  );
};

export default Navbar;
