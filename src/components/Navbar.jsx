import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, ArrowRight, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle scroll detection for sticky navbar style changes
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'UMKM Lokal', path: '/umkm' },
    { name: 'Impact Tracker', path: '/impact' },
    { name: 'Tentang Kami', path: '/about' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-nav py-2.5 shadow-lg shadow-slate-100/40'
          : 'bg-slate-50/70 backdrop-blur-lg border-b border-slate-200/20 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <Link to="/" className="flex items-center group">
            <img 
              src="/logo-econesia.png" 
              alt="Econesia Logo" 
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all duration-300 nav-link-underline ${
                    isActive
                      ? 'bg-emerald-800/10 text-emerald-850 shadow-inner'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden md:flex items-center space-x-2.5">
            <Link
              to="/dashboard"
              className="flex items-center space-x-1.5 px-4 py-2 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 hover:text-slate-900 transition-all duration-300"
            >
              <LayoutDashboard size={14} className="text-slate-400 group-hover:text-slate-900" />
              <span>Dashboard UMKM</span>
            </Link>
            <Link
              to="/marketplace"
              className="flex items-center space-x-1.5 px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-800/15 hover:shadow-emerald-950/20 transform hover:-translate-y-0.5 transition-all duration-300 laser-shine-btn"
            >
              <span>Belanja Sekarang</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-emerald-800 focus:outline-none p-2 rounded-xl hover:bg-slate-100 transition-all"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={22} className="transform rotate-90 transition-transform duration-300" /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Responsive Menu) */}
      <div
        className={`md:hidden absolute left-0 right-0 bg-slate-50 border-b border-slate-200/90 shadow-2xl transition-all duration-500 ease-out ${
          isOpen ? 'top-full opacity-100 pointer-events-auto' : 'top-[-300px] opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-emerald-800/15 text-emerald-850 pl-5 border-l-4 border-emerald-800'
                    : 'text-slate-600 hover:text-emerald-800 hover:bg-slate-100/50'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-4 grid grid-cols-2 gap-3 px-3">
            <Link
              to="/dashboard"
              className="flex items-center justify-center space-x-1.5 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all"
            >
              <LayoutDashboard size={14} />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/marketplace"
              className="flex items-center justify-center space-x-1.5 py-2.5 bg-emerald-800 text-white rounded-xl text-xs font-bold hover:bg-emerald-900 transition-all shadow-md shadow-emerald-800/10"
            >
              <span>Belanja</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
