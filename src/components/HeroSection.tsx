import React from 'react';
import { Layers, Terminal } from 'lucide-react';
import { ArrowButton } from './ArrowButton';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  return (
    <section className="hero-section" aria-label="Hero Section">
      {/* Title & Intro */}
      <div className="hero-header">
        <h1 className="hero-title">
          SOFTWARE <span className="hero-title-muted">ENGINEER</span>
        </h1>
        <p className="hero-description">
          I'm Gokul, a SharePoint Developer and Frontend Engineer at Aufait Technologies. I build responsive web applications and enterprise solutions using React, TypeScript, SharePoint Framework (SPFx), Power Automate, and Microsoft 365. I enjoy transforming complex business requirements into intuitive, scalable, and user-friendly digital experiences.
        </p>
      </div>

      {/* Numerical Highlights */}
      <div className="hero-stats">
        <div className="stat-item">
          <div className="stat-number">+1</div>
          <div className="stat-label">
            <span>YEARS OF</span>
            <span>EXPERIENCE</span>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-number">+6</div>
          <div className="stat-label">
            <span>PROJECTS</span>
            <span>COMPLETED</span>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-number">∞</div>
          <div className="stat-label">
            <span>CONTINUOUS</span>
            <span>LEARNING</span>
          </div>
        </div>
      </div>

      {/* Featured Feature Cards */}
      <div className="hero-cards-row">
        {/* Card 1: Orange - Enterprise SharePoint Development */}
        <div className="feature-card orange-card">
          <div className="card-top-icon">
            <Layers size={28} />
          </div>
          <div className="card-bg-waves">
            <svg viewBox="0 0 300 200" fill="none" preserveAspectRatio="none">
              <path
                d="M-50 120 C 50 40, 200 180, 350 90"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <path
                d="M-30 170 C 80 90, 220 220, 380 140"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="card-content-area">
            <h3 className="card-title">Enterprise SharePoint Development</h3>
            <p className="card-tagline">Building custom SPFx web parts, React-based interfaces, SharePoint integrations, and business process solutions.</p>
          </div>
          <div className="card-bottom">
            <span></span>
            <ArrowButton to="/experience" theme="orange" />
          </div>
        </div>

        {/* Card 2: Lime Green - Frontend Engineering & Automation */}
        <div className="feature-card green-card">
          <div className="card-top-icon">
            <Terminal size={28} />
          </div>
          <div className="card-bg-waves">
            <svg viewBox="0 0 300 200" fill="none" preserveAspectRatio="none">
              <path
                d="M-40 60 C 80 180, 220 40, 360 160"
                stroke="rgba(21, 19, 18, 0.18)"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <path
                d="M-20 120 C 100 220, 240 100, 390 200"
                stroke="rgba(21, 19, 18, 0.12)"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="card-content-area">
            <h3 className="card-title">Frontend Engineering & Automation</h3>
            <p className="card-tagline">React · TypeScript · JavaScript · Power Automate · Microsoft 365</p>
          </div>
          <div className="card-bottom">
            <span></span>
            <ArrowButton to="/projects" theme="green" />
          </div>
        </div>
      </div>
    </section>
  );
};
