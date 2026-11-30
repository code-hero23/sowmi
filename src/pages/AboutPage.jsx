import React from 'react';
import {
  MessageSquare
} from 'lucide-react';
import { designerProfile } from '../data/projectsData';
import SkillsSection from '../components/SkillsSection';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ContactSection from '../components/ContactSection';

export default function AboutPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#FAF8F5] dark:bg-[#121110] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1.5 sm:mb-2">
            Designer Profile & Background
          </span>
          <h1 className="font-serif text-3xl sm:text-6xl text-[#1C1917] dark:text-[#FAF8F5] tracking-tight leading-tight">
            About Sowmiya G
          </h1>
          <p className="text-sm sm:text-lg text-[#57534E] dark:text-[#A8A29E] font-light mt-3 sm:mt-4 leading-relaxed">
            Interior Designer and 2D & 3D Visualizer crafting functional, elegant, and thoughtfully balanced residential spaces based in Chennai, India.
          </p>
        </div>

        {/* Hero Narrative Section with Portrait Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start pb-12 sm:pb-20 border-b border-[#E7E3DC] dark:border-[#292524]">
          {/* Portrait & Core Facts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#D6D0C7] dark:border-[#292524] bg-stone-900 aspect-[4/5] flex flex-col justify-end p-6 sm:p-8 text-white">
              <img
                src="/projects/project4/MBR.png"
                alt="Interior Render Work by Sowmiya G"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-1.5 sm:space-y-2">
                <span className="inline-block text-[9px] sm:text-[10px] uppercase tracking-widest text-[#FAF8F5] bg-[#4A5D4E] dark:bg-[#728C76] px-2.5 sm:px-3 py-1 rounded-full font-semibold">
                  Interior Designer
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  Sowmiya G
                </h2>
                <p className="text-xs text-stone-300">
                  Chennai, Tamil Nadu, India
                </p>
                <div className="pt-2 sm:pt-3 border-t border-stone-700 text-xs text-stone-400 space-y-1">
                  <p>Email: {designerProfile.email}</p>
                  <p>Phone: +91 {designerProfile.phone}</p>
                </div>
              </div>
            </div>

            {/* Quick Fact Box */}
            <div className="bg-white dark:bg-[#1C1A18] p-5 sm:p-6 rounded-2xl border border-[#E7E3DC] dark:border-[#292524] space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-[#1C1917] dark:text-[#FAF8F5] font-semibold">
                Direct Contact
              </h4>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
                Available for full residential turnkey consulting, 3D visualization freelance projects, and design firm collaboration.
              </p>
              <a
                href={`https://wa.me/${designerProfile.whatsappNumber}?text=Hi%20Sowmiya,%20I%20would%20like%20to%20discuss%20an%20interior%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 bg-[#25D366] text-white py-3 rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-[#1EBE5D] transition-all touch-press"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Biography & Philosophy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-semibold block">
                Professional Summary
              </span>
              <p className="text-sm sm:text-base text-[#1C1917] dark:text-[#FAF8F5] font-normal leading-relaxed bg-[#F3EFEA] dark:bg-[#1C1A18] p-5 sm:p-6 rounded-2xl border border-[#E7E3DC] dark:border-[#292524]">
                {designerProfile.summary}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] dark:text-[#FAF8F5]">
                Design Philosophy & Methodology
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
                {designerProfile.designPhilosophy}
              </p>
              <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
                {designerProfile.intro}
              </p>
            </div>

            {/* Core Capabilities */}
            <div className="space-y-4 pt-2 sm:pt-4">
              <h4 className="text-xs uppercase tracking-widest text-[#1C1917] dark:text-[#FAF8F5] font-semibold">
                End-to-End Execution Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {designerProfile.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#1C1A18] border border-[#E7E3DC] dark:border-[#292524]"
                  >
                    <h5 className="font-serif text-base sm:text-lg text-[#1C1917] dark:text-[#FAF8F5] mb-1">
                      {cap.title}
                    </h5>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] font-light leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="py-12 sm:py-20 border-b border-[#E7E3DC] dark:border-[#292524]">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1.5 sm:mb-2">
              Career Timeline
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] dark:text-[#FAF8F5]">
              Experience & History
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] font-light mt-1.5 sm:mt-2">
              Professional positions and responsibilities from accredited organizations.
            </p>
          </div>

          <div className="max-w-4xl">
            <ExperienceTimeline />
          </div>
        </div>

        {/* Skills Section */}
        <div className="py-12 sm:py-20">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1.5 sm:mb-2">
              Software & Practical Skills
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] dark:text-[#FAF8F5]">
              Technical Proficiencies
            </h2>
          </div>

          <SkillsSection />
        </div>

        {/* Contact CTA */}
        <ContactSection />
      </div>
    </div>
  );
}
