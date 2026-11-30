import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageSquare, ArrowUpRight, MapPin } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#181614] dark:bg-[#0A0908] text-[#D6D0C7] pt-16 sm:pt-20 pb-12 border-t border-[#292524]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 sm:pb-16 border-b border-[#292524]">
          {/* Col 1: Brand & Studio Description */}
          <div className="md:col-span-5 space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <span className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF8F5] tracking-wide block">
                {designerProfile.name}
              </span>
              <p className="text-xs uppercase tracking-widest text-[#A8A29E] font-medium">
                {designerProfile.role}
              </p>
            </div>
            <p className="text-sm text-[#A8A29E] leading-relaxed max-w-md font-light">
              Crafting serene, human-centric residential spaces in Chennai. From millimeter-precision 2D factory drawings to photorealistic 3D interior visualization, bringing tailored architectural ideas to vibrant reality.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#78716C]">
              <MapPin className="w-3.5 h-3.5 text-[#C26D53]" />
              <span>{designerProfile.location}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#FAF8F5] font-semibold">
              Explore Portfolio
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A8A29E]">
              <li>
                <Link to="/" className="hover:text-[#FAF8F5] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#FAF8F5] transition-colors">
                  Selected Projects Gallery
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FAF8F5] transition-colors">
                  About & Background
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF8F5] transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Connect */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#FAF8F5] font-semibold">
              Get in Touch
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${designerProfile.email}`}
                className="flex items-center space-x-3 text-[#A8A29E] hover:text-[#FAF8F5] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-[#292524] flex items-center justify-center text-[#D6D0C7] group-hover:bg-[#4A5D4E] group-hover:text-white transition-colors flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="truncate">{designerProfile.email}</span>
              </a>

              <a
                href={`tel:${designerProfile.phone}`}
                className="flex items-center space-x-3 text-[#A8A29E] hover:text-[#FAF8F5] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-[#292524] flex items-center justify-center text-[#D6D0C7] group-hover:bg-[#4A5D4E] group-hover:text-white transition-colors flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91 {designerProfile.phone}</span>
              </a>

              <a
                href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20would%20like%20to%20discuss%20an%20interior%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-[#A8A29E] hover:text-[#FAF8F5] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-[#292524] flex items-center justify-center text-[#D6D0C7] group-hover:bg-[#25D366] group-hover:text-white transition-colors flex-shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <span>Chat via WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#78716C] gap-4 text-center sm:text-left">
          <p>© {currentYear} Sowmiya G. All rights reserved.</p>
          <p className="flex items-center justify-center space-x-2">
            <span>Interior Architecture & 3D Visualization</span>
            <span>•</span>
            <span>Chennai, India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
