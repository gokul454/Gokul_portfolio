import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p className="footer-text">
          Made by <span className="footer-accent">React + Vite</span> | Copyright &copy; {new Date().getFullYear()} <span className="footer-accent">gokulganga79@gmail.com</span>
        </p>
      </div>
    </footer>
  );
};
