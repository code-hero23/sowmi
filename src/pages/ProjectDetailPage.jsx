import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Check,
  Maximize2,
  MessageSquare,
  Mail,
  ChevronRight
} from 'lucide-react';
import { projectsData, designerProfile } from '../data/projectsData';
import ImageLightbox from '../components/ImageLightbox';

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const project = projectsData.find((p) => p.slug === slug || p.id === slug);

  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    currentIndex: 0
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center pt-24 px-4 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] dark:text-[#FAF8F5] mb-4">
          Project Not Found
        </h2>
        <p className="text-sm text-[#57534E] dark:text-[#A8A29E] mb-6">
          The requested project could not be located in the portfolio.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center space-x-2 bg-[#1C1917] dark:bg-[#FAF8F5] text-white dark:text-[#1C1917] px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Projects</span>
        </Link>
      </div>
    );
  }

  const openLightbox = (index) => {
    setLightboxState({ isOpen: true, currentIndex: index });
  };

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const nextImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % project.gallery.length
    }));
  };

  const prevImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex:
        (prev.currentIndex - 1 + project.gallery.length) % project.gallery.length
    }));
  };

  const whatsappInquiryUrl = `https://wa.me/${designerProfile.whatsappNumber}?text=${encodeURIComponent(
    `Hi Sowmiya, I loved your "${project.title}" (${project.category}) project in your portfolio and would like to discuss a similar interior design / 3D visualization project.`
  )}`;

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <div className="pt-20 sm:pt-28 pb-16 sm:pb-24 bg-[#FAF8F5] dark:bg-[#121110] min-h-screen">
      {/* Top Breadcrumb & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6">
        <div className="flex items-center justify-between text-xs">
          <Link
            to="/projects"
            className="inline-flex items-center space-x-1.5 uppercase tracking-widest text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAF8F5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Projects</span>
          </Link>

          <div className="flex items-center space-x-1.5 uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E] text-[10px] sm:text-xs">
            <span>{project.category}</span>
            <span>/</span>
            <span className="text-[#1C1917] dark:text-[#FAF8F5] font-medium truncate max-w-[120px] sm:max-w-none">
              {project.title}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-6">
        <div className="space-y-3 sm:space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="bg-[#4A5D4E] dark:bg-[#728C76] text-[#FAF8F5] text-[10px] sm:text-[11px] uppercase tracking-widest px-3 py-1 rounded-full font-medium">
              {project.category}
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E] bg-white dark:bg-[#1C1A18] border border-[#E7E3DC] dark:border-[#292524] px-3 py-1 rounded-full">
              {project.style}
            </span>
            <span className="text-xs text-[#78716C] dark:text-[#A8A29E] flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-[#C26D53]" />
              <span>{project.location}</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1917] dark:text-[#FAF8F5] font-normal leading-tight">
            {project.title}
          </h1>

          <p className="text-sm sm:text-lg text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
            {project.description}
          </p>
        </div>
      </section>

      {/* Main Full-Width Featured Render */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6">
        <div
          onClick={() => openLightbox(0)}
          className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-xl border border-[#E7E3DC] dark:border-[#292524] bg-stone-100 dark:bg-stone-900"
        >
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full aspect-[16/10] sm:aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-102"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />

          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between text-white">
            <div className="space-y-0.5 sm:space-y-1">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-stone-300">
                Primary 3D Render
              </span>
              <p className="text-xs sm:text-sm font-light text-stone-100 line-clamp-1">
                {project.gallery[0]?.caption || project.title}
              </p>
            </div>

            <span className="inline-flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs uppercase tracking-widest font-medium hover:bg-white hover:text-[#1C1917] transition-all">
              <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Fullscreen</span>
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Details & Specifications Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column: Design Concept & Scope */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-semibold mb-2.5 sm:mb-3">
                Design Concept & Spatial Strategy
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
                {project.designConcept}
              </p>
            </div>

            {/* Materials & Finishes */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#1C1917] dark:text-[#FAF8F5] font-semibold mb-3 sm:mb-4">
                Materials & Specified Finishes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {project.materials.map((mat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-2.5 sm:space-x-3 bg-white dark:bg-[#1C1A18] p-3 sm:p-3.5 rounded-xl border border-[#E7E3DC] dark:border-[#292524] text-xs text-[#1C1917] dark:text-[#FAF8F5]"
                  >
                    <Check className="w-4 h-4 text-[#4A5D4E] dark:text-[#728C76] flex-shrink-0 mt-0.5" />
                    <span className="font-light">{mat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scope of Work */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#1C1917] dark:text-[#FAF8F5] font-semibold mb-2">
                Scope of Work Delivered
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] font-light bg-white dark:bg-[#1C1A18] p-4 rounded-xl border border-[#E7E3DC] dark:border-[#292524]">
                {project.scope}
              </p>
            </div>
          </div>

          {/* Right Column: Project Metadata Box & Direct Inquiry CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#1C1A18] p-6 sm:p-8 rounded-2xl border border-[#E7E3DC] dark:border-[#292524] shadow-xs space-y-5 sm:space-y-6">
              <h3 className="font-serif text-2xl text-[#1C1917] dark:text-[#FAF8F5] border-b border-[#F3EFEA] dark:border-[#292524] pb-3 sm:pb-4">
                Project Technicals
              </h3>

              <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
                <div className="flex justify-between py-1 border-b border-[#FAF8F5] dark:border-[#292524]">
                  <span className="text-[#78716C] dark:text-[#A8A29E]">Location</span>
                  <span className="font-medium text-[#1C1917] dark:text-[#FAF8F5]">{project.location}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#FAF8F5] dark:border-[#292524]">
                  <span className="text-[#78716C] dark:text-[#A8A29E]">Design Style</span>
                  <span className="font-medium text-[#1C1917] dark:text-[#FAF8F5]">{project.style}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#FAF8F5] dark:border-[#292524]">
                  <span className="text-[#78716C] dark:text-[#A8A29E]">Year</span>
                  <span className="font-medium text-[#1C1917] dark:text-[#FAF8F5]">{project.year}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#FAF8F5] dark:border-[#292524]">
                  <span className="text-[#78716C] dark:text-[#A8A29E]">Renders</span>
                  <span className="font-medium text-[#1C1917] dark:text-[#FAF8F5]">{project.gallery.length} Images</span>
                </div>
              </div>

              {/* Software used */}
              <div className="pt-1">
                <span className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E] block mb-2 font-medium">
                  Software Stack:
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.software.map((soft) => (
                    <span
                      key={soft}
                      className="text-[11px] sm:text-xs bg-[#F3EFEA] dark:bg-[#292524] text-[#1C1917] dark:text-[#FAF8F5] px-2.5 sm:px-3 py-1 rounded font-medium"
                    >
                      {soft}
                    </span>
                  ))}
                </div>
              </div>

              {/* Discuss Similar Project Button */}
              <div className="pt-3 sm:pt-4 border-t border-[#F3EFEA] dark:border-[#292524] space-y-3">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-[#25D366] text-white py-3.5 rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-[#1EBE5D] transition-all shadow-md touch-press"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuss a Similar Project</span>
                </a>

                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-[#1C1917] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1C1917] py-3.5 rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-[#4A5D4E] dark:hover:bg-[#728C76] dark:hover:text-white transition-all touch-press"
                >
                  <Mail className="w-4 h-4" />
                  <span>Request Full Quotation</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Project Visual Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16 border-t border-[#E7E3DC] dark:border-[#292524]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-2 sm:gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1">
              Visual Documentation
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1917] dark:text-[#FAF8F5]">
              Alternate Perspectives & Views
            </h2>
          </div>
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E]">
            Tap any render to expand
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {project.gallery.map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-xl overflow-hidden bg-white dark:bg-[#1C1A18] border border-[#E7E3DC] dark:border-[#292524] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-900">
                <img
                  src={img.url}
                  alt={img.caption || `Render ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-2.5 sm:p-3 rounded-full bg-white dark:bg-[#121110] text-[#1C1917] dark:text-white shadow-lg">
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </div>

              {/* Tag / Caption */}
              <div className="p-3.5 sm:p-4 bg-white dark:bg-[#1C1A18] border-t border-[#F3EFEA] dark:border-[#292524]">
                {img.tag && (
                  <span className="inline-block text-[9px] sm:text-[10px] uppercase tracking-wider text-[#4A5D4E] dark:text-[#728C76] font-semibold mb-1">
                    {img.tag}
                  </span>
                )}
                <p className="text-[11px] sm:text-xs text-[#57534E] dark:text-[#A8A29E] font-light line-clamp-2 leading-relaxed">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Next Project Footer Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-16">
        <Link
          to={`/project/${nextProject.slug}`}
          className="group block p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1C1A18] border border-[#E7E3DC] dark:border-[#292524] hover:border-[#4A5D4E] dark:hover:border-[#728C76] hover:shadow-lg transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E] block mb-1">
                Next Project →
              </span>
              <h3 className="font-serif text-xl sm:text-3xl text-[#1C1917] dark:text-[#FAF8F5] group-hover:text-[#4A5D4E] dark:group-hover:text-[#728C76] transition-colors">
                {nextProject.title}
              </h3>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] font-light mt-0.5">
                {nextProject.location} • {nextProject.category}
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FAF8F5] dark:bg-[#121110] border border-[#E7E3DC] dark:border-[#292524] flex items-center justify-center group-hover:bg-[#4A5D4E] dark:group-hover:bg-[#728C76] group-hover:text-white transition-colors flex-shrink-0">
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </div>
        </Link>
      </section>

      {/* Lightbox Component */}
      <ImageLightbox
        isOpen={lightboxState.isOpen}
        images={project.gallery}
        currentIndex={lightboxState.currentIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
}
