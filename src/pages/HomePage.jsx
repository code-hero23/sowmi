import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  CheckCircle2,
  Maximize2
} from 'lucide-react';
import { projectsData, designerProfile } from '../data/projectsData';
import ProjectGrid from '../components/ProjectGrid';
import ProjectFilter from '../components/ProjectFilter';
import SkillsSection from '../components/SkillsSection';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ContactSection from '../components/ContactSection';
import ImageLightbox from '../components/ImageLightbox';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    images: [],
    currentIndex: 0
  });

  const categories = [
    'All Projects',
    'Kitchens',
    'Bedrooms',
    'Living Rooms',
    'Full Home'
  ];

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.allCategories.includes(activeCategory));

  const openLightbox = (images, index = 0) => {
    setLightboxState({
      isOpen: true,
      images,
      currentIndex: index
    });
  };

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const nextImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length
    }));
  };

  const prevImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex:
        (prev.currentIndex - 1 + prev.images.length) % prev.images.length
    }));
  };

  const heroImageSrc = '/projects/project1/contemporary-charcoal-modular-kitchen-with-tall-units.png';

  return (
    <div className="pt-20 sm:pt-24 lg:pt-28">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-[80vh] sm:min-h-[85vh] flex items-center border-b border-[#E7E3DC] dark:border-[#292524] overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-[#F3EFEA]/60 dark:from-[#121110] dark:to-[#1C1A18]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left Column: Editorial Headline & Bio */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8 z-10 text-left">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/80 dark:bg-[#1C1A18]/80 backdrop-blur-sm border border-[#E7E3DC] dark:border-[#292524] px-3.5 py-1.5 rounded-full shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#4A5D4E] dark:bg-[#728C76] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#57534E] dark:text-[#A8A29E] font-medium">
                  Based in Chennai, India | 2D & 3D Visualization
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-2 sm:space-y-3">
                <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl font-normal text-[#1C1917] dark:text-[#FAF8F5] tracking-tight leading-[1.1]">
                  Designing Spaces.
                  <span className="block italic text-[#4A5D4E] dark:text-[#728C76] font-light">
                    Creating Experiences.
                  </span>
                </h1>
                <p className="text-sm sm:text-lg text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed max-w-xl pt-1">
                  Interior Designer & 3D Visualizer crafting functional, elegant, and thoughtfully designed residential spaces across Chennai.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center space-x-2 bg-[#1C1917] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1C1917] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#4A5D4E] dark:hover:bg-[#728C76] dark:hover:text-white transition-all duration-300 shadow-md group cursor-pointer touch-press"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 bg-white dark:bg-[#1C1A18] text-[#1C1917] dark:text-[#FAF8F5] border border-[#D6D0C7] dark:border-[#292524] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:border-[#1C1917] dark:hover:border-[#FAF8F5] transition-all duration-300 touch-press"
                >
                  <span>Contact Me</span>
                </Link>
              </div>

              {/* Key Pillars */}
              <div className="pt-6 sm:pt-8 border-t border-[#E7E3DC] dark:border-[#292524] grid grid-cols-3 gap-3 sm:gap-6">
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] dark:text-[#FAF8F5] block">
                    2+ Years
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E] mt-0.5 block">
                    Experience
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] dark:text-[#FAF8F5] block">
                    5+ Suites
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E] mt-0.5 block">
                    Visualized
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] dark:text-[#FAF8F5] block">
                    100%
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E] mt-0.5 block">
                    Tailored Renders
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Render Exhibition Display */}
            <div className="lg:col-span-6 relative mt-4 lg:mt-0">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E7E3DC] dark:border-[#292524] group bg-stone-100 dark:bg-stone-900">
                <img
                  src={heroImageSrc}
                  alt="Contemporary Charcoal Modular Kitchen Design by Sowmiya G"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ambient Overlay Tag */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-end justify-between text-white">
                  <div>
                    <span className="inline-block bg-[#FAF8F5]/90 dark:bg-[#121110]/90 backdrop-blur-md text-[#1C1917] dark:text-[#FAF8F5] text-[9px] sm:text-[10px] uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full font-semibold mb-1.5">
                      Modular Kitchen
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-white">
                      The Charcoal & Maple Residence
                    </h3>
                    <p className="text-[11px] sm:text-xs text-stone-300 font-light">
                      Anna Nagar, Chennai • 3D Render
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      openLightbox(
                        projectsData[0].gallery.map((g) => ({
                          url: g.url,
                          caption: g.caption
                        })),
                        0
                      )
                    }
                    aria-label="View Fullscreen Render"
                    className="p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white text-white hover:text-black backdrop-blur-md transition-all cursor-pointer touch-press"
                  >
                    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>

              {/* Decorative Subtle Floating Card */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-white dark:bg-[#1C1A18] p-4 rounded-xl border border-[#E7E3DC] dark:border-[#292524] shadow-lg max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/10 dark:bg-[#728C76]/20 flex items-center justify-center text-[#4A5D4E] dark:text-[#728C76]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1C1917] dark:text-[#FAF8F5]">
                      Photorealistic 3D Renders
                    </p>
                    <p className="text-[11px] text-[#78716C] dark:text-[#A8A29E] font-light">
                      Lifelike textures & ambient lighting
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SELECTED PROJECTS ===================== */}
      <section id="projects" className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#121110]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4 border-b border-[#E7E3DC] dark:border-[#292524] pb-6 sm:pb-8">
            <div className="space-y-1.5 sm:space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block">
                Visual Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] dark:text-[#FAF8F5]">
                Selected Residential Projects
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] max-w-md font-light leading-relaxed">
              Explore bespoke residential spaces crafted with ergonomic space planning, detailed 2D production execution, and photorealistic 3D interior renders.
            </p>
          </div>

          {/* Category Filter */}
          <ProjectFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          {/* Project Gallery Grid */}
          <div className="mt-6 sm:mt-8">
            <ProjectGrid projects={filteredProjects} />
          </div>
        </div>
      </section>

      {/* ===================== DESIGNER PROFILE / ABOUT ME ===================== */}
      <section className="py-16 sm:py-24 bg-[#F3EFEA] dark:bg-[#1C1A18] border-y border-[#E7E3DC] dark:border-[#292524]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Visual Portrait / Editorial Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#D6D0C7] dark:border-[#292524] shadow-xl bg-white aspect-[4/5] flex flex-col justify-end p-6 sm:p-8">
                <img
                  src="/projects/project2/Enscape_2026-05-24-23-45-42.png"
                  alt="Interior Design Work by Sowmiya G"
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.85]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181614] via-[#181614]/60 to-transparent" />

                <div className="relative z-10 text-white space-y-2 sm:space-y-3">
                  <span className="inline-block bg-[#4A5D4E] dark:bg-[#728C76] text-[#FAF8F5] text-[9px] sm:text-[10px] uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full font-semibold">
                    Profile & Philosophy
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    Sowmiya G
                  </h3>
                  <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D6D0C7]">
                    Interior Designer & 3D Visualizer • Chennai
                  </p>
                  <p className="text-xs text-stone-300 font-light pt-2 border-t border-stone-600">
                    "Every design begins by listening to the homeowner's lifestyle, sculpting light, and selecting authentic textures that endure."
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Narrative & Specializations */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="space-y-2 sm:space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block">
                  About the Designer
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] dark:text-[#FAF8F5]">
                  Bridging Creative Vision & Precise Execution
                </h2>
              </div>

              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
                <p>{designerProfile.summary}</p>
                <p>{designerProfile.intro}</p>
              </div>

              {/* Specializations Grid */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase tracking-widest text-[#1C1917] dark:text-[#FAF8F5] font-semibold">
                  Residential Design Focus
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                  {designerProfile.specializations.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center space-x-2 bg-white dark:bg-[#121110] px-3.5 py-2.5 rounded-lg border border-[#E7E3DC] dark:border-[#292524] text-xs text-[#1C1917] dark:text-[#FAF8F5]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4A5D4E] dark:text-[#728C76] flex-shrink-0" />
                      <span className="font-medium">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Link to Full About Page */}
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold bg-[#1C1917] dark:bg-[#FAF8F5] text-white dark:text-[#1C1917] px-6 py-3 rounded-full hover:bg-[#4A5D4E] dark:hover:bg-[#728C76] dark:hover:text-white transition-colors touch-press"
                >
                  <span>Read Full Background</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20would%20like%20to%20discuss%20a%20residential%20interior%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#1C1917] dark:text-[#FAF8F5] hover:text-[#4A5D4E] dark:hover:text-[#728C76] transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SKILLS & TOOLKIT ===================== */}
      <section className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#121110]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1.5">
              Technical Expertise
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] dark:text-[#FAF8F5]">
              Design Skills & Software Stack
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] font-light mt-2 sm:mt-3">
              Proficient in both photorealistic 3D computer rendering and production-grade 2D drafting for seamless factory manufacturing and site assembly.
            </p>
          </div>

          <SkillsSection />
        </div>
      </section>

      {/* ===================== EXPERIENCE TIMELINE ===================== */}
      <section className="py-16 sm:py-24 bg-[#F3EFEA] dark:bg-[#1C1A18] border-t border-[#E7E3DC] dark:border-[#292524]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-16">
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1.5">
              Career Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] dark:text-[#FAF8F5]">
              Professional Experience
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] font-light mt-2 sm:mt-3">
              Track record across residential interior studios and civil engineering apprenticeships in Tamil Nadu.
            </p>
          </div>

          <div className="max-w-4xl">
            <ExperienceTimeline />
          </div>
        </div>
      </section>

      {/* ===================== CONTACT SECTION ===================== */}
      <ContactSection />

      {/* Lightbox Component */}
      <ImageLightbox
        isOpen={lightboxState.isOpen}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
}
