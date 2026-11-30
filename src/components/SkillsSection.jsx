import React from 'react';
import { Layers, Check, Cpu } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function SkillsSection() {
  return (
    <section className="py-8 sm:py-12 space-y-10 sm:space-y-12">
      {/* Software Skills */}
      <div>
        <div className="flex items-center space-x-3 mb-5 sm:mb-6">
          <div className="w-8 h-8 rounded-full bg-[#4A5D4E]/10 dark:bg-[#728C76]/20 flex items-center justify-center text-[#4A5D4E] dark:text-[#728C76]">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] dark:text-[#FAF8F5]">
              Software & 3D Visualization Toolkit
            </h3>
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E]">
              Industry standard modeling & photorealistic rendering
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {designerProfile.softwareSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-white dark:bg-[#1C1A18] p-4 sm:p-5 rounded-xl border border-[#E7E3DC] dark:border-[#292524] hover:border-[#4A5D4E] dark:hover:border-[#728C76] hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="font-serif text-lg sm:text-xl font-medium text-[#1C1917] dark:text-[#FAF8F5] group-hover:text-[#4A5D4E] dark:group-hover:text-[#728C76] transition-colors">
                  {skill.name}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#4A5D4E] dark:text-[#728C76] font-semibold bg-[#FAF8F5] dark:bg-[#121110] px-2 py-0.5 rounded border border-[#E7E3DC] dark:border-[#292524]">
                  {skill.level}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#78716C] dark:text-[#A8A29E] leading-snug font-light">
                {skill.category}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Core Architectural Competencies */}
      <div>
        <div className="flex items-center space-x-3 mb-5 sm:mb-6">
          <div className="w-8 h-8 rounded-full bg-[#C26D53]/10 dark:bg-[#D98268]/20 flex items-center justify-center text-[#C26D53] dark:text-[#D98268]">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] dark:text-[#FAF8F5]">
              Professional & Practical Competencies
            </h3>
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E]">
              End-to-end execution, site coordination & client servicing
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {designerProfile.coreCompetencies.map((comp) => (
            <div
              key={comp}
              className="flex items-center space-x-2 bg-white dark:bg-[#1C1A18] border border-[#D6D0C7] dark:border-[#292524] text-[#1C1917] dark:text-[#FAF8F5] px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-medium hover:border-[#4A5D4E] dark:hover:border-[#728C76] transition-all"
            >
              <Check className="w-3.5 h-3.5 text-[#4A5D4E] dark:text-[#728C76]" />
              <span>{comp}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
