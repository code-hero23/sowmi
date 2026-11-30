import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md shadow-sm border-b border-[#E7E3DC]/80 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="/" className="group flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#1C1917] text-[#FAF8F5] flex items-center justify-center font-serif text-lg tracking-wider group-hover:bg-[#4A5D4E] transition-colors duration-300">
            SG
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-normal tracking-wide text-[#1C1917] leading-none group-hover:text-[#4A5D4E] transition-colors">
              SOWMIYA G
            </span>
            <span className="text-[11px] uppercase tracking-widest text-[#78716C] mt-1 font-sans">
              Interior Design & 3D Visualization
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-widest uppercase transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#4A5D4E] font-medium'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#4A5D4E] rounded-full" />
                )}
              </Link>
            );
          })}

          <a
            href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20came%20across%20your%20interior%20design%20portfolio%20and%20would%20love%20to%20discuss%20a%20project.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-medium bg-[#1C1917] text-[#FAF8F5] px-5 py-2.5 rounded-full hover:bg-[#4A5D4E] transition-all duration-300 hover:shadow-md"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 text-[#1C1917] hover:text-[#4A5D4E] focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#E7E3DC] px-6 py-8 shadow-xl transition-all">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg tracking-widest uppercase transition-colors ${
                    isActive
                      ? 'text-[#4A5D4E] font-semibold pl-2 border-l-2 border-[#4A5D4E]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-[#E7E3DC] flex flex-col space-y-3">
              <a
                href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20would%20like%20to%20discuss%20an%20interior%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center text-xs uppercase tracking-widest font-medium bg-[#1C1917] text-[#FAF8F5] py-3 rounded-full hover:bg-[#4A5D4E] transition-colors"
              >
                Enquire on WhatsApp
              </a>
              <p className="text-xs text-center text-[#78716C]">
                Based in Chennai, India • 8807728719
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
