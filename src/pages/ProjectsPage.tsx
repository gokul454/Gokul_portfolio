import React from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { projectsData } from '../data/portfolioData';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="content-section">
      <div className="section-header">
        <h1 className="section-title">
          ALL <span className="title-muted">PROJECTS</span>
        </h1>
      </div>
      <div className="section-list">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};
