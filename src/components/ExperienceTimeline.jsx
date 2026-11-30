import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function ExperienceTimeline() {
  return (
    <div className="relative pl-5 sm:pl-8 border-l border-[#D6D0C7] dark:border-[#292524] space-y-8 sm:space-y-12">
      {designerProfile.experience.map((exp, index) => (
        <div key={index} className="relative group">
          {/* Timeline Dot */}
          <div className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#FAF8F5] dark:bg-[#121110] border-2 border-[#4A5D4E] dark:border-[#728C76] group-hover:bg-[#4A5D4E] transition-colors" />

          {/* Card */}
          <div className="bg-white dark:bg-[#1C1A18] p-5 sm:p-8 rounded-xl border border-[#E7E3DC] dark:border-[#292524] hover:border-[#4A5D4E]/40 dark:hover:border-[#728C76]/40 transition-all duration-300 shadow-xs hover:shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-[#4A5D4E] dark:text-[#728C76] bg-[#4A5D4E]/10 dark:bg-[#728C76]/15 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                {exp.type}
              </span>
              <span className="flex items-center space-x-1.5 text-xs text-[#78716C] dark:text-[#A8A29E] font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{exp.period}</span>
              </span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] dark:text-[#FAF8F5] mb-1">
              {exp.role}
            </h3>
            <h4 className="text-xs sm:text-sm font-medium text-[#57534E] dark:text-[#A8A29E] mb-3 sm:mb-4">
              {exp.company} <span className="text-[#A8A29E] dark:text-[#78716C] font-normal">• {exp.location}</span>
            </h4>

            <ul className="space-y-2 sm:space-y-2.5">
              {exp.responsibilities.map((resp, rIdx) => (
                <li
                  key={rIdx}
                  className="flex items-start space-x-2.5 sm:space-x-3 text-xs sm:text-sm text-[#57534E] dark:text-[#D6D0C7] font-light leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#4A5D4E] dark:text-[#728C76] flex-shrink-0 mt-0.5" />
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
