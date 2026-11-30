import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Layers } from 'lucide-react';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <article className="group relative flex flex-col bg-white dark:bg-[#1C1A18] rounded-xl overflow-hidden border border-[#E7E3DC] dark:border-[#292524] hover:border-[#4A5D4E]/50 dark:hover:border-[#728C76]/50 hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <Link
        to={`/project/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-900"
      >
        <img
          src={project.heroImage}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-300" />

        {/* Category Pill Tag */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
          <span className="inline-block bg-[#FAF8F5]/95 dark:bg-[#121110]/95 backdrop-blur-md text-[#1C1917] dark:text-[#FAF8F5] text-[10px] sm:text-[11px] uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full font-medium border border-[#E7E3DC] dark:border-[#292524]">
            {project.category}
          </span>
        </div>

        {/* Style Tag Top Right */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
          <span className="inline-block bg-black/50 backdrop-blur-md text-[#FAF8F5] text-[9px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full">
            {project.style}
          </span>
        </div>

        {/* Hover View Button on Desktop / Visible on Mobile bottom right */}
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center space-x-1.5 bg-[#FAF8F5] dark:bg-[#121110] text-[#1C1917] dark:text-[#FAF8F5] text-[10px] sm:text-xs uppercase tracking-wider font-semibold px-3 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg border border-[#E7E3DC] dark:border-[#292524]">
            <span>View</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#4A5D4E] dark:text-[#728C76]" />
          </span>
        </div>
      </Link>

      {/* Content Details */}
      <div className="p-4 sm:p-6 flex flex-col flex-grow justify-between bg-white dark:bg-[#1C1A18]">
        <div>
          <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#78716C] dark:text-[#A8A29E] mb-2 font-medium">
            <span className="flex items-center space-x-1.5">
              <MapPin className="w-3 h-3 text-[#C26D53] flex-shrink-0" />
              <span>{project.location}</span>
            </span>
            <span>{project.year}</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] dark:text-[#FAF8F5] group-hover:text-[#4A5D4E] dark:group-hover:text-[#728C76] transition-colors leading-snug mb-2">
            <Link to={`/project/${project.slug}`}>
              {project.title}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] line-clamp-2 leading-relaxed font-light mb-4">
            {project.description}
          </p>
        </div>

        {/* Footer Meta: Renders count & Software */}
        <div className="pt-3 sm:pt-4 border-t border-[#F3EFEA] dark:border-[#292524] flex items-center justify-between text-xs text-[#78716C] dark:text-[#A8A29E]">
          <span className="flex items-center space-x-1.5 text-[11px] sm:text-xs">
            <Layers className="w-3.5 h-3.5 text-[#4A5D4E] dark:text-[#728C76]" />
            <span>{project.gallery.length} Renders</span>
          </span>

          <div className="flex items-center space-x-1 sm:space-x-1.5">
            {project.software.slice(0, 3).map((soft) => (
              <span
                key={soft}
                className="bg-[#F3EFEA] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D0C7] text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded"
              >
                {soft}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
