import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Compass,
  Layers,
  CheckCircle2,
  Phone,
  MessageSquare,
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

  // Hero image chosen from project1 or project4
  const heroImageSrc = '/projects/project1/contemporary-charcoal-modular-kitchen-with-tall-units.png';

  return (
    <div className="pt-24 lg:pt-28">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-[85vh] flex items-center border-b border-[#E7E3DC] overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-[#F3EFEA]/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Editorial Headline & Bio */}
            <div className="lg:col-span-6 space-y-8 z-10">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-[#E7E3DC] px-4 py-1.5 rounded-full shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#4A5D4E] animate-pulse" />
                <span className="text-[11px] uppercase tracking-widest text-[#57534E] font-medium">
                  Based in Chennai, India | 2D & 3D Visualization
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-normal text-[#1C1917] tracking-tight leading-[1.08]">
                  Designing Spaces.
                  <span className="block italic text-[#4A5D4E] font-light">
                    Creating Experiences.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-[#57534E] font-light leading-relaxed max-w-xl pt-2">
                  Interior Designer & 3D Visualizer crafting functional, elegant, and thoughtfully designed residential spaces across Chennai.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center space-x-2 bg-[#1C1917] text-[#FAF8F5] px-7 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#4A5D4E] transition-all duration-300 shadow-md group cursor-pointer"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 bg-white text-[#1C1917] border border-[#D6D0C7] px-7 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:border-[#1C1917] transition-all duration-300"
                >
                  <span>Contact Me</span>
                </Link>
              </div>

              {/* Key Pillars */}
              <div className="pt-8 border-t border-[#E7E3DC] grid grid-cols-3 gap-6">
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] block">
                    2+ Years
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#78716C] mt-1 block">
                    Industry Experience
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] block">
                    5+ Suites
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#78716C] mt-1 block">
                    Featured Visualizations
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] block">
                    100%
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#78716C] mt-1 block">
                    Tailored Renders
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Render Exhibition Display */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E7E3DC] group bg-stone-100">
                <img
                  src={heroImageSrc}
                  alt="Contemporary Charcoal Modular Kitchen Design by Sowmiya G"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ambient Overlay Tag */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <span className="inline-block bg-[#FAF8F5]/90 backdrop-blur-md text-[#1C1917] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold mb-2">
                      Featured Project • Modular Kitchen
                    </span>
                    <h3 className="font-serif text-2xl text-white">
                      The Charcoal & Maple Residence
                    </h3>
                    <p className="text-xs text-stone-300 font-light">
                      Anna Nagar, Chennai • Rendered in Enscape & SketchUp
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
                    className="p-3 rounded-full bg-white/20 hover:bg-white text-white hover:text-black backdrop-blur-md transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Decorative Subtle Floating Card */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-white p-4 rounded-xl border border-[#E7E3DC] shadow-lg max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#4A5D4E]/10 flex items-center justify-center text-[#4A5D4E]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Photorealistic 3D Renders
                    </p>
                    <p className="text-[11px] text-[#78716C] font-light">
                      Lifelike materials, lighting & acoustics
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SELECTED PROJECTS ===================== */}
      <section id="projects" className="py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 border-b border-[#E7E3DC] pb-8">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium block">
                Visual Portfolio
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
                Selected Residential Projects
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-md font-light leading-relaxed">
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
          <div className="mt-8">
            <ProjectGrid projects={filteredProjects} />
          </div>
        </div>
      </section>

      {/* ===================== DESIGNER PROFILE / ABOUT ME ===================== */}
      <section className="py-24 bg-[#F3EFEA] border-y border-[#E7E3DC]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual Portrait / Editorial Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#D6D0C7] shadow-xl bg-white aspect-[4/5] flex flex-col justify-end p-8">
                {/* Background render showcase as portrait ambient backdrop */}
                <img
                  src="/projects/project2/Enscape_2026-05-24-23-45-42.png"
                  alt="Interior Design Work by Sowmiya G"
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.85]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181614] via-[#181614]/60 to-transparent" />

                <div className="relative z-10 text-white space-y-3">
                  <span className="inline-block bg-[#4A5D4E] text-[#FAF8F5] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">
                    Profile & Philosophy
                  </span>
                  <h3 className="font-serif text-3xl font-normal text-white">
                    Sowmiya G
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#D6D0C7]">
                    Interior Designer & 3D Visualizer • Chennai
                  </p>
                  <p className="text-xs text-stone-300 font-light pt-2 border-t border-stone-600">
                    "Every design begins by listening to the homeowner's lifestyle, sculpting light, and selecting authentic textures that endure."
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Narrative & Specializations */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium block">
                  About the Designer
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
                  Bridging Creative Vision & Precise Execution
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#57534E] font-light leading-relaxed">
                <p>{designerProfile.summary}</p>
                <p>{designerProfile.intro}</p>
              </div>

              {/* Specializations Grid */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase tracking-widest text-[#1C1917] font-semibold">
                  Residential Design Focus
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {designerProfile.specializations.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center space-x-2 bg-white px-3.5 py-2.5 rounded-lg border border-[#E7E3DC] text-xs text-[#1C1917]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4A5D4E] flex-shrink-0" />
                      <span className="font-medium">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Link to Full About Page */}
              <div className="pt-4 flex items-center space-x-4">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold bg-[#1C1917] text-white px-6 py-3 rounded-full hover:bg-[#4A5D4E] transition-colors"
                >
                  <span>Read Full Background</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20would%20like%20to%20discuss%20a%20residential%20interior%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#1C1917] hover:text-[#4A5D4E] transition-colors"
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
      <section className="py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium block mb-2">
              Technical Expertise
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
              Design Skills & Software Stack
            </h2>
            <p className="text-sm text-[#57534E] font-light mt-3">
              Proficient in both photorealistic 3D computer rendering and production-grade 2D drafting for seamless factory manufacturing and site assembly.
            </p>
          </div>

          <SkillsSection />
        </div>
      </section>

      {/* ===================== EXPERIENCE TIMELINE ===================== */}
      <section className="py-24 bg-[#F3EFEA] border-t border-[#E7E3DC]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium block mb-2">
              Career Journey
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917]">
              Professional Experience
            </h2>
            <p className="text-sm text-[#57534E] font-light mt-3">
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
