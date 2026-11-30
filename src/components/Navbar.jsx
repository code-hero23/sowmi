import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sun, Moon, Phone } from 'lucide-react';
import { designerProfile } from '../data/projectsData';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/90 dark:bg-[#121110]/90 backdrop-blur-md shadow-sm border-b border-[#E7E3DC]/80 dark:border-[#292524] py-3.5 sm:py-4'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand / Logo */}
          <Link to="/" className="group flex items-center space-x-2.5 sm:space-x-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1C1917] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1C1917] flex items-center justify-center font-serif text-base sm:text-lg tracking-wider group-hover:bg-[#4A5D4E] dark:group-hover:bg-[#728C76] dark:group-hover:text-white transition-colors duration-300">
              SG
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-normal tracking-wide text-[#1C1917] dark:text-[#FAF8F5] leading-none group-hover:text-[#4A5D4E] dark:group-hover:text-[#728C76] transition-colors">
                SOWMIYA G
              </span>
              <span className="text-[9px] sm:text-[11px] uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E] mt-0.5 sm:mt-1 font-sans">
                Interior Design & 3D Visualization
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs lg:text-sm tracking-widest uppercase transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#4A5D4E] dark:text-[#728C76] font-medium'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAF8F5]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#4A5D4E] dark:bg-[#728C76] rounded-full" />
                  )}
                </Link>
              );
            })}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full border border-[#E7E3DC] dark:border-[#292524] text-[#1C1917] dark:text-[#FAF8F5] bg-white dark:bg-[#1C1A18] hover:bg-[#F3EFEA] dark:hover:bg-[#292524] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#57534E]" />
              )}
            </button>

            <a
              href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20came%20across%20your%20interior%20design%20portfolio%20and%20would%20love%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-medium bg-[#1C1917] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1C1917] px-5 py-2.5 rounded-full hover:bg-[#4A5D4E] dark:hover:bg-[#728C76] dark:hover:text-white transition-all duration-300 hover:shadow-md"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Right Controls: Dark Mode & Hamburger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full border border-[#E7E3DC] dark:border-[#292524] text-[#1C1917] dark:text-[#FAF8F5] bg-white dark:bg-[#1C1A18] transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#57534E]" />
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-[#1C1917] dark:text-[#FAF8F5] hover:text-[#4A5D4E] dark:hover:text-[#728C76] focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Full-Screen Backdrop & Drawer */}
        {isOpen && (
          <div className="fixed inset-x-0 top-[60px] bottom-0 bg-[#FAF8F5] dark:bg-[#121110] border-t border-[#E7E3DC] dark:border-[#292524] px-6 py-6 shadow-2xl flex flex-col justify-between overflow-y-auto md:hidden z-50">
            <div className="flex flex-col space-y-4 pt-2">
              <span className="text-[10px] uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E] font-semibold">
                Menu Navigation
              </span>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-xl font-serif py-2 transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-[#4A5D4E] dark:text-[#728C76] font-semibold pl-3 border-l-2 border-[#4A5D4E] dark:border-[#728C76]'
                        : 'text-[#57534E] dark:text-[#D6D0C7] hover:text-[#1C1917] dark:hover:text-[#FAF8F5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#E7E3DC] dark:border-[#292524] space-y-3 pb-8">
              <a
                href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20would%20like%20to%20discuss%20an%20interior%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center text-xs uppercase tracking-widest font-semibold bg-[#25D366] text-white py-3.5 rounded-full flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:${designerProfile.phone}`}
                className="w-full text-center text-xs uppercase tracking-widest font-semibold bg-[#1C1917] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1C1917] py-3.5 rounded-full flex items-center justify-center space-x-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call +91 {designerProfile.phone}</span>
              </a>

              <p className="text-[11px] text-center text-[#78716C] dark:text-[#A8A29E] pt-2">
                Chennai, India • sowmiyaganesan17@gmail.com
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
