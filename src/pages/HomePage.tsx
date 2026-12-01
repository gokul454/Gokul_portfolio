import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProjectCard } from '../components/ProjectCard';
import { JobCard } from '../components/JobCard';
import { ToolCard } from '../components/ToolCard';
import { BlogCard } from '../components/BlogCard';
import { ContactForm } from '../components/ContactForm';
import { projectsData, experienceData, toolsData, blogData } from '../data/portfolioData';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const featuredProjects = projectsData.slice(0, 3);
  const featuredExperience = experienceData.slice(0, 3);
  const featuredTools = toolsData.slice(0, 6);
  const featuredBlog = blogData.slice(0, 3);

  return (
    <div className="home-sections">
      {/* Hero */}
      <HeroSection />

      {/* Recent Projects */}
      <section className="content-section" id="projects" aria-label="Recent Projects">
        <div className="section-header">
          <h2 className="section-title">
            RECENT <span className="title-muted">PROJECTS</span>
          </h2>
          <Link to="/projects" className="view-all-button">
            View all <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="section-list">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="content-section" id="experience" aria-label="Work Experience">
        <div className="section-header">
          <h2 className="section-title">
            WORK <span className="title-muted">EXPERIENCE</span>
          </h2>
          <Link to="/experience" className="view-all-button">
            View all <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="section-list">
          {featuredExperience.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Premium Tools */}
      <section className="content-section" id="tools" aria-label="Premium Tools">
        <div className="section-header">
          <h2 className="section-title">
            PREMIUM <span className="title-muted">TOOLS</span>
          </h2>
          <Link to="/tools" className="view-all-button">
            View all <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="tools-grid">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Design Thoughts / Blog */}
      <section className="content-section" id="blog" aria-label="Design Thoughts">
        <div className="section-header">
          <h2 className="section-title">
            DESIGN <span className="title-muted">THOUGHTS</span>
          </h2>
          <Link to="/blog" className="view-all-button">
            View all <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="section-list">
          {featuredBlog.map((article) => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="content-section" id="contact" aria-label="Contact">
        <div className="section-header">
          <h2 className="section-title">
            LET'S WORK <span className="title-muted">TOGETHER</span>
          </h2>
        </div>
        <div className="contact-wrapper">
          <ContactForm />
        </div>
      </section>
    </div>
  );
};
