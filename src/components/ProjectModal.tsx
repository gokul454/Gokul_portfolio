import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Workflow,
  Cpu,
  Database,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  Award
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose
}) => {
  const navigate = useNavigate();
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus modal container
    const timer = setTimeout(() => {
      modalContentRef.current?.focus();
    }, 50);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === backdropRef.current) {
      onClose();
    }
  };

  const handleContactClick = () => {
    onClose();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const overview = project.overview;

  return createPortal(
    <div
      ref={backdropRef}
      className="project-modal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      id="project-overview-modal"
    >
      <div
        ref={modalContentRef}
        className="project-modal-container"
        tabIndex={-1}
      >
        {/* Sticky Modal Topbar */}
        <div className="project-modal-topbar">
          <div className="project-modal-badge-group">
            <span className="project-modal-badge project-modal-badge--accent">
              <span className="modal-badge-dot" />
              {project.category || 'Professional Work'}
            </span>
            <span className="project-modal-badge project-modal-badge--pill">
              <Sparkles size={12} />
              Enterprise Case Study
            </span>
          </div>

          <button
            type="button"
            className="project-modal-close-btn"
            onClick={onClose}
            aria-label="Close project overview"
            id="close-project-modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Modal Content (Hero + Details) */}
        <div className="project-modal-body">
          {/* Hero Section */}
          <div className="project-modal-hero">
            <div className="project-modal-banner-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-modal-banner-img"
              />
              <div className="project-modal-banner-overlay" />
              <div className="project-modal-banner-content">
                <span className="project-modal-lead-tag">
                  {overview?.status || 'Active Production Deployment'}
                </span>
                <h1 id="project-modal-title" className="project-modal-title">
                  {project.title}
                </h1>
                {overview?.tagline && (
                  <p className="project-modal-tagline">{overview.tagline}</p>
                )}
              </div>
            </div>
          </div>

          {/* Meta Pills Strip */}
          <div className="project-modal-meta-grid">
            <div className="modal-meta-card">
              <div className="modal-meta-icon">
                <Briefcase size={16} />
              </div>
              <div className="modal-meta-text">
                <span className="modal-meta-label">Role</span>
                <span className="modal-meta-val">{overview?.role || 'SharePoint Developer'}</span>
              </div>
            </div>

            <div className="modal-meta-card">
              <div className="modal-meta-icon">
                <Building2 size={16} />
              </div>
              <div className="modal-meta-text">
                <span className="modal-meta-label">Organization</span>
                <span className="modal-meta-val">{overview?.company || 'Aufait Technologies'}</span>
              </div>
            </div>

            <div className="modal-meta-card">
              <div className="modal-meta-icon">
                <MapPin size={16} />
              </div>
              <div className="modal-meta-text">
                <span className="modal-meta-label">Location</span>
                <span className="modal-meta-val">{overview?.location || 'Calicut, Kerala, India'}</span>
              </div>
            </div>

            <div className="modal-meta-card">
              <div className="modal-meta-icon">
                <Calendar size={16} />
              </div>
              <div className="modal-meta-text">
                <span className="modal-meta-label">Timeline</span>
                <span className="modal-meta-val">{overview?.duration || '2024 – Present'}</span>
              </div>
            </div>
          </div>

          {/* Key Metrics Impact Highlights */}
          {overview?.metrics && overview.metrics.length > 0 && (
            <section className="modal-section" aria-label="Key Impact Metrics">
              <div className="section-label-row">
                <Award size={16} className="section-label-icon" />
                <h2 className="modal-section-heading">Key Impact & Outcomes</h2>
              </div>
              <div className="modal-metrics-grid">
                {overview.metrics.map((m, idx) => (
                  <div key={idx} className="modal-metric-card">
                    <div className="modal-metric-number">{m.metric}</div>
                    <div className="modal-metric-label">{m.label}</div>
                    <p className="modal-metric-detail">{m.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Executive Overview / Challenge & Solution */}
          <section className="modal-section" aria-label="Project Overview">
            <div className="section-label-row">
              <Layers size={16} className="section-label-icon" />
              <h2 className="modal-section-heading">Executive Summary</h2>
            </div>
            <p className="modal-lead-paragraph">
              {overview?.about || project.summary || project.description}
            </p>

            <div className="modal-two-col-grid">
              {overview?.challenge && (
                <div className="modal-info-panel modal-info-panel--challenge">
                  <div className="panel-title-row">
                    <span className="panel-indicator indicator-orange" />
                    <h3 className="panel-title">The Challenge</h3>
                  </div>
                  <p className="panel-text">{overview.challenge}</p>
                </div>
              )}

              {overview?.solution && (
                <div className="modal-info-panel modal-info-panel--solution">
                  <div className="panel-title-row">
                    <span className="panel-indicator indicator-green" />
                    <h3 className="panel-title">Engineering Solution</h3>
                  </div>
                  <p className="panel-text">{overview.solution}</p>
                </div>
              )}
            </div>
          </section>

          {/* Key Modules & Systems Built */}
          {overview?.keyModules && overview.keyModules.length > 0 && (
            <section className="modal-section" aria-label="Core Business Modules">
              <div className="section-label-row">
                <Workflow size={16} className="section-label-icon" />
                <h2 className="modal-section-heading">Key Modules & Capabilities Delivered</h2>
              </div>
              <div className="modal-modules-grid">
                {overview.keyModules.map((mod, idx) => (
                  <div key={idx} className="modal-module-card">
                    <div className="module-card-header">
                      <h3 className="module-title">{mod.title}</h3>
                      {mod.highlight && (
                        <span className="module-highlight-tag">{mod.highlight}</span>
                      )}
                    </div>
                    <p className="module-description">{mod.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technical Architecture Highlights */}
          {overview?.architectureHighlights && overview.architectureHighlights.length > 0 && (
            <section className="modal-section" aria-label="Architecture Highlights">
              <div className="section-label-row">
                <Cpu size={16} className="section-label-icon" />
                <h2 className="modal-section-heading">Architecture & Engineering Highlights</h2>
              </div>
              <ul className="modal-checklist">
                {overview.architectureHighlights.map((item, idx) => (
                  <li key={idx} className="checklist-item">
                    <CheckCircle2 size={18} className="checklist-icon" />
                    <span className="checklist-text">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Technology Stack Groups */}
          {overview?.techStack && overview.techStack.length > 0 && (
            <section className="modal-section" aria-label="Technology Stack">
              <div className="section-label-row">
                <Database size={16} className="section-label-icon" />
                <h2 className="modal-section-heading">Technologies & Integrations</h2>
              </div>
              <div className="modal-tech-groups">
                {overview.techStack.map((group, idx) => (
                  <div key={idx} className="tech-group-card">
                    <h3 className="tech-group-title">{group.category}</h3>
                    <div className="tech-tags-wrapper">
                      {group.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="tech-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Core Responsibilities */}
          {overview?.responsibilities && overview.responsibilities.length > 0 && (
            <section className="modal-section" aria-label="Key Responsibilities">
              <div className="section-label-row">
                <ShieldCheck size={16} className="section-label-icon" />
                <h2 className="modal-section-heading">Engineering Responsibilities</h2>
              </div>
              <div className="modal-responsibilities-grid">
                {overview.responsibilities.map((resp, idx) => (
                  <div key={idx} className="resp-card">
                    <span className="resp-bullet" />
                    <p className="resp-text">{resp}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Confidentiality Notice */}
          {overview?.confidentialityNotice && (
            <div className="modal-confidentiality-box">
              <Lock size={18} className="lock-icon" />
              <p className="confidentiality-text">{overview.confidentialityNotice}</p>
            </div>
          )}
        </div>

        {/* Sticky Modal Action Footer */}
        <div className="project-modal-footer">
          <div className="footer-status-text">
            <span>Production SharePoint & Microsoft 365 Enterprise Project</span>
          </div>
          <div className="footer-actions">
            <button
              type="button"
              className="footer-btn footer-btn--secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="button"
              className="footer-btn footer-btn--primary"
              onClick={handleContactClick}
            >
              <Mail size={16} />
              Discuss This Project
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
