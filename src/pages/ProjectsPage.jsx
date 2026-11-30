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
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium block mb-2">
            Curated Visual Gallery
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#1C1917] tracking-tight">
            Interior Projects & 3D Visualization
          </h1>
          <p className="text-base text-[#57534E] font-light mt-4 leading-relaxed">
            A comprehensive showcase of residential interiors designed and visualized by Sowmiya G. Featuring contemporary modular kitchens, ergonomic wardrobes, luxurious living lounges, and traditional-modern Pooja mandirs.
          </p>

          <div className="flex items-center space-x-6 pt-6 text-xs text-[#78716C] uppercase tracking-wider">
            <span className="flex items-center space-x-2">
              <span className="font-semibold text-[#1C1917]">{projectsData.length}</span>
              <span>Complete Projects</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-2">
              <Layers className="w-3.5 h-3.5 text-[#4A5D4E]" />
              <span className="font-semibold text-[#1C1917]">{totalRenders}</span>
              <span>Photorealistic 3D Renders</span>
            </span>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-12 border-y border-[#E7E3DC] py-2">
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
