import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Layers } from 'lucide-react';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <article className="group relative flex flex-col bg-white rounded-lg overflow-hidden border border-[#E7E3DC] hover:border-[#4A5D4E]/40 hover:shadow-xl transition-all duration-500">
      {/* Image Container */}
      <Link
        to={`/project/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-stone-100"
      >
        <img
          src={project.heroImage}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300" />

        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-block bg-[#FAF8F5]/90 backdrop-blur-md text-[#1C1917] text-[11px] uppercase tracking-widest px-3 py-1 rounded-full font-medium border border-[#E7E3DC]">
            {project.category}
          </span>
        </div>

        {/* Style Tag Top Right */}
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-block bg-black/40 backdrop-blur-md text-[#FAF8F5] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
            {project.style}
          </span>
        </div>

        {/* Hover View Button */}
        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center space-x-1.5 bg-[#FAF8F5] text-[#1C1917] text-xs uppercase tracking-wider font-medium px-4 py-2 rounded-full shadow-lg">
            <span>View Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#4A5D4E]" />
          </span>
        </div>
      </Link>

      {/* Content Details */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-xs text-[#78716C] mb-2 font-medium">
            <span className="flex items-center space-x-1.5">
              <MapPin className="w-3 h-3 text-[#C26D53]" />
              <span>{project.location}</span>
            </span>
            <span>{project.year}</span>
          </div>

          <h3 className="font-serif text-2xl text-[#1C1917] group-hover:text-[#4A5D4E] transition-colors leading-tight mb-2">
            <Link to={`/project/${project.slug}`}>
              {project.title}
            </Link>
          </h3>

          <p className="text-sm text-[#57534E] line-clamp-2 leading-relaxed font-light mb-4">
            {project.description}
          </p>
        </div>

        {/* Footer Meta: Renders count & Software */}
        <div className="pt-4 border-t border-[#F3EFEA] flex items-center justify-between text-xs text-[#78716C]">
          <span className="flex items-center space-x-1.5">
            <Layers className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <span>{project.gallery.length} 3D Renders</span>
          </span>

          <div className="flex items-center space-x-1.5">
            {project.software.slice(0, 3).map((soft) => (
              <span
                key={soft}
                className="bg-[#F3EFEA] text-[#57534E] text-[10px] px-2 py-0.5 rounded"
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
