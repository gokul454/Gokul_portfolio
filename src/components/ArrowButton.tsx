import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ArrowButton.css';

interface ArrowButtonProps {
  to?: string;
  href?: string;
  theme?: 'orange' | 'green' | 'default';
  className?: string;
}

export const ArrowButton: React.FC<ArrowButtonProps> = ({
  to,
  href,
  theme = 'default',
  className = ''
}) => {
  const content = (
    <div className={`arrow-btn-box ${theme} ${className}`}>
      <ArrowUpRight size={18} className="arrow-icon" />
    </div>
  );

  if (to) {
    return <Link to={to} className="arrow-btn-link">{content}</Link>;
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="arrow-btn-link">
        {content}
      </a>
    );
  }

  return <button type="button" className="arrow-btn-link">{content}</button>;
};
