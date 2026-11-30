import React from 'react';
import ProjectCard from './ProjectCard';

export default function ProjectGrid({ projects = [] }) {
  if (!projects.length) {
    return (
      <div className="text-center py-20 bg-white rounded-xl border border-dashed border-[#E7E3DC] p-8">
        <p className="text-lg font-serif text-[#57534E]">
          No projects found in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, idx) => (
        <ProjectCard key={project.id} project={project} index={idx} />
      ))}
    </div>
  );
}
