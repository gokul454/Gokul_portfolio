import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import './StickyProfile.css';

interface StickyProfileProps {
  name?: string;
  role?: string;
  location?: string;
  bio?: string;
  image?: string;
  email?: string;
  github?: string;
  linkedin?: string;
}

export const StickyProfile: React.FC<StickyProfileProps> = ({
  name = "Gokul K",
  role = "SharePoint Developer · Frontend Engineer",
  location = "Calicut, Kerala, India",
  bio = "building responsive web applications and enterprise solutions using React, TypeScript, SPFx, and Microsoft 365.",
  image = "https://bjldgpiepbrvbngrchvw.supabase.co/storage/v1/object/sign/avatar/Cinematic%20Monochrome%20Portrait%20on%20Orange%20(1).png?token=eyJraWQiOiI1Y2NjNDJkMi0wZTYyLTRhYTItOWI2OS1mZjZiYWQxOGEzMmMiLCJhbGciOiJIUzUxMiJ9.eyJ1cmwiOiJhdmF0YXIvQ2luZW1hdGljIE1vbm9jaHJvbWUgUG9ydHJhaXQgb24gT3JhbmdlICgxKS5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk1Njg2OTg1LCJleHAiOjYxMTU2ODY5ODV9.RB_RHWA_j_Qn3qxF2HQKXoqU5e7dFjQwK3_EycReKe1VszqwdhiT7MkiQb0UV-zVr2de_jS-ww1ZOU38TH2vqQ",
  email = "mailto:gokulgangadhran79@gmail.com",
  github = "https://github.com/gokul454",
  linkedin = "https://www.linkedin.com/in/gokul-k-902176325/"
}) => {
  return (
    <aside className="profile-card" aria-label="Profile Card">
      {/* Top decorative SVG shape badge with GG initials */}
      {/* <div className="profile-shape-top">
        <svg viewBox="0 0 194 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0C50 15 144 15 194 0V70C154 95 40 95 0 70V0Z"
            fill="rgb(244, 108, 56)"
          />
        </svg>
        <span className="profile-badge-text">GG</span>
      </div> */}

      <div className="profile-image-container">
        <img
          src={image}
          alt={name}
          className="profile-image"
          loading="eager"
        />
      </div>

      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-role">{role}</p>
        
        {location && (
          <div className="profile-location">
            <MapPin size={14} className="location-icon" />
            <span>{location}</span>
          </div>
        )}

        <p className="profile-bio">{bio}</p>

        <div className="profile-socials">
          {/* GitHub */}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
          )}

          {/* LinkedIn */}
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          )}

          {/* Email */}
          {email && (
            <a
              href={email}
              className="social-icon-btn"
              aria-label="Send Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Bottom decorative stamp shape */}
      <div className="profile-shape-bottom">
        <svg viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 20C40 35 160 35 190 20C170 5 30 5 10 20Z"
            fill="rgba(244, 108, 56, 0.15)"
          />
        </svg>
      </div>
    </aside>
  );
};
