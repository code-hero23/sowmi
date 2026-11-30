import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function ExperienceTimeline() {
  return (
    <div className="relative pl-6 md:pl-8 border-l border-[#D6D0C7] space-y-12">
      {designerProfile.experience.map((exp, index) => (
        <div key={index} className="relative group">
          {/* Timeline Dot */}
          <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#FAF8F5] border-2 border-[#4A5D4E] group-hover:bg-[#4A5D4E] transition-colors" />

          {/* Card */}
          <div className="bg-white p-6 md:p-8 rounded-lg border border-[#E7E3DC] hover:border-[#4A5D4E]/30 transition-all duration-300 shadow-sm hover:shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#4A5D4E] bg-[#4A5D4E]/10 px-3 py-1 rounded-full">
                {exp.type}
              </span>
              <span className="flex items-center space-x-1.5 text-xs text-[#78716C] font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{exp.period}</span>
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#1C1917] mb-1">
              {exp.role}
            </h3>
            <h4 className="text-sm font-medium text-[#57534E] mb-4">
              {exp.company} <span className="text-[#A8A29E] font-normal">• {exp.location}</span>
            </h4>

            <ul className="space-y-2.5">
              {exp.responsibilities.map((resp, rIdx) => (
                <li
                  key={rIdx}
                  className="flex items-start space-x-3 text-sm text-[#57534E] font-light leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#4A5D4E] flex-shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
