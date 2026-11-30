import React from 'react';
import { Layers, Check, Cpu } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function SkillsSection() {
  return (
    <section className="py-16">
      <div className="space-y-12">
        {/* Software Skills */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#4A5D4E]/10 flex items-center justify-center text-[#4A5D4E]">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#1C1917]">
                Software & 3D Visualization Toolkit
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#78716C]">
                Industry standard design, modeling & rendering tools
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {designerProfile.softwareSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-white p-5 rounded-lg border border-[#E7E3DC] hover:border-[#4A5D4E] hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-xl font-medium text-[#1C1917] group-hover:text-[#4A5D4E] transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#4A5D4E] font-semibold bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#E7E3DC]">
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-[#78716C] leading-snug font-light">
                  {skill.category}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Architectural Competencies */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#C26D53]/10 flex items-center justify-center text-[#C26D53]">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#1C1917]">
                Professional & Practical Competencies
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#78716C]">
                End-to-end execution, site coordination & client servicing
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {designerProfile.coreCompetencies.map((comp) => (
              <div
                key={comp}
                className="flex items-center space-x-2 bg-[#FAF8F5] border border-[#D6D0C7] text-[#1C1917] px-4 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium hover:bg-white hover:border-[#4A5D4E] transition-all"
              >
                <Check className="w-3.5 h-3.5 text-[#4A5D4E]" />
                <span>{comp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
