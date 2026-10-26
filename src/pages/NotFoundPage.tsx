import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="content-section" style={{ textAlign: 'center', alignItems: 'center', padding: '60px 0' }}>
      <h1 className="section-title">
        404 <span className="title-muted">PAGE NOT FOUND</span>
      </h1>
      <p className="text-gray" style={{ maxWidth: '400px' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="back-link" style={{ marginTop: '16px' }}>
        <ArrowLeft size={16} /> Return to Home
      </Link>
    </div>
  );
};
