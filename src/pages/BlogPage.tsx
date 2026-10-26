import React from 'react';
import { BlogCard } from '../components/BlogCard';
import { blogData } from '../data/portfolioData';

export const BlogPage: React.FC = () => {
  return (
    <div className="content-section">
      <div className="section-header">
        <h1 className="section-title">
          ALL <span className="title-muted">THOUGHTS</span>
        </h1>
      </div>
      <div className="section-list">
        {blogData.map((article) => (
          <BlogCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};
