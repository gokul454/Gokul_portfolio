import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p className="footer-text">
          Made by <span className="footer-accent">Templyo</span> | Recreated with <span className="footer-accent">React + Vite</span>
        </p>
      </div>
    </footer>
  );
};
