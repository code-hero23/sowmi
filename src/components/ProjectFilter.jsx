import React from 'react';

export default function ProjectFilter({
  categories = [],
  activeCategory = 'All Projects',
  onSelectCategory
}) {
  return (
    <div className="flex items-center sm:justify-center gap-2 overflow-x-auto py-3 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 font-medium whitespace-nowrap cursor-pointer touch-press ${
              isActive
                ? 'bg-[#1C1917] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#1C1917] shadow-md scale-102 sm:scale-105'
                : 'bg-white dark:bg-[#1C1A18] text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAF8F5] border border-[#E7E3DC] dark:border-[#292524]'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
