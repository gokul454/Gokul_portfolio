import React, { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import './ProjectCard.css';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isProfessional = project.category?.trim().toLowerCase() === 'professional work';

  const handleCardClick = (e: React.MouseEvent) => {
    if (isProfessional) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isProfessional && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  const cardInner = (
    <>
      <div className="project-card-left">
        <div className="project-image-box">
          <img
            src={project.image}
            alt={project.title}
            className="project-thumb"
            loading="lazy"
          />
        </div>
        <div className="project-details">
          <div className="project-tags-row">
            {project.category && (
              <span
                className={`project-category-badge ${
                  isProfessional ? 'project-category-badge--professional' : ''
                }`}
              >
                {isProfessional && <span className="category-pulse-dot" />}
                {project.category}
              </span>
            )}
            <span className="project-tech-tag">{project.description}</span>
          </div>
          <h3 className="project-title">{project.title}</h3>
          {project.summary && <p className="project-summary">{project.summary}</p>}
        </div>
      </div>

      <div
        className="project-arrow-box"
        title={isProfessional ? 'Open detailed overview' : 'Visit project link'}
      >
        {isProfessional ? 
        (
          <div className="project-action-indicator">
            <span className="project-action-label">Overview</span>
            <Eye size={18} className="project-arrow-icon" />
          </div>
        ) 
        : (
          <ArrowUpRight size={22} className="project-arrow-icon" />
        )}
      </div>
    </>
  );

  return (
    <>
      {isProfessional ? (
        <div
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onKeyDown={handleKeyDown}
          className="project-card project-card--interactive"
          id={`project-${project.id}`}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          aria-label={`Open detailed overview for ${project.title}`}
        >
          {cardInner}
        </div>
      ) : (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card"
          id={`project-${project.id}`}
        >
          {cardInner}
        </a>
      )}

      {/* Render detailed popup modal for Professional Work */}
      {isProfessional && (
        <ProjectModal
          project={project}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};
