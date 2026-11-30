import React from 'react';

export default function ProjectFilter({
  categories = [],
  activeCategory = 'All Projects',
  onSelectCategory
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 py-6">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 font-medium cursor-pointer ${
              isActive
                ? 'bg-[#1C1917] text-[#FAF8F5] shadow-md scale-105'
                : 'bg-white text-[#57534E] hover:text-[#1C1917] border border-[#E7E3DC] hover:border-[#1C1917]/30'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
