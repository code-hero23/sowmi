import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import ProjectGrid from '../components/ProjectGrid';
import ProjectFilter from '../components/ProjectFilter';
import { Layers } from 'lucide-react';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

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

  const totalRenders = projectsData.reduce((acc, p) => acc + p.gallery.length, 0);

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#FAF8F5] dark:bg-[#121110] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="text-xs uppercase tracking-widest text-[#4A5D4E] dark:text-[#728C76] font-medium block mb-1.5 sm:mb-2">
            Curated Visual Gallery
          </span>
          <h1 className="font-serif text-3xl sm:text-6xl text-[#1C1917] dark:text-[#FAF8F5] tracking-tight leading-tight">
            Interior Projects & 3D Visualization
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] font-light mt-3 sm:mt-4 leading-relaxed">
            A comprehensive showcase of residential interiors designed and visualized by Sowmiya G. Featuring contemporary modular kitchens, ergonomic wardrobes, luxurious living lounges, and traditional-modern Pooja mandirs.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-4 sm:pt-6 text-[11px] sm:text-xs text-[#78716C] dark:text-[#A8A29E] uppercase tracking-wider">
            <span className="flex items-center space-x-1.5">
              <span className="font-semibold text-[#1C1917] dark:text-[#FAF8F5]">{projectsData.length}</span>
              <span>Complete Projects</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-[#4A5D4E] dark:text-[#728C76]" />
              <span className="font-semibold text-[#1C1917] dark:text-[#FAF8F5]">{totalRenders}</span>
              <span>Photorealistic 3D Renders</span>
            </span>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-8 sm:mb-12 border-y border-[#E7E3DC] dark:border-[#292524] py-2">
          <ProjectFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>

        {/* Grid */}
        <ProjectGrid projects={filteredProjects} />
      </div>
    </div>
  );
}
