import React from 'react';
import { JobCard } from '../components/JobCard';
import { experienceData } from '../data/portfolioData';

export const ExperiencePage: React.FC = () => {
  return (
    <div className="content-section">
      <div className="section-header">
        <h1 className="section-title">
          WORK <span className="title-muted">EXPERIENCE</span>
        </h1>
      </div>
      <div className="section-list">
        {experienceData.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};
