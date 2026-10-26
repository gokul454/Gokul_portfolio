import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { ExperienceItem } from '../data/portfolioData';
import './JobCard.css';

interface JobCardProps {
  job: ExperienceItem;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <a
      href={job.link || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="job-card"
    >
      <div className="job-card-main">
        <div className="job-header">
          <div className="job-title-group">
            <h3 className="job-company">{job.role ? `${job.role} · ${job.companyName}` : job.companyName}</h3>
            {job.location && (
              <span className="job-location">
                <MapPin size={12} />
                {job.location}
              </span>
            )}
          </div>
          <span className="job-date">{job.date}</span>
        </div>
        <p className="job-desc">{job.description}</p>
      </div>

      <div className="job-arrow-box">
        <ArrowUpRight size={22} className="job-arrow-icon" />
      </div>
    </a>
  );
};
