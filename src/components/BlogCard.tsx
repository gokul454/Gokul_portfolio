import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { BlogItem } from '../data/portfolioData';
import './BlogCard.css';

interface BlogCardProps {
  article: BlogItem;
}

export const BlogCard: React.FC<BlogCardProps> = ({ article }) => {
  const formattedDate = React.useMemo(() => {
    try {
      if (!article.date) return '';
      const d = new Date(article.date);
      return isNaN(d.getTime()) ? article.date : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return article.date;
    }
  }, [article.date]);

  return (
    <Link to={`/blog/${article.slug}`} className="blog-card">
      <div className="blog-card-details">
        <h3 className="blog-title">{article.title}</h3>
        <p className="blog-summary">{article.summary}</p>
        <div className="blog-meta">
          <span className="blog-date">{formattedDate}</span>
          <span className="blog-dot">•</span>
          <span className="blog-read-time">{article.readTime}</span>
        </div>
      </div>

      <div className="blog-arrow-box">
        <ArrowUpRight size={22} className="blog-arrow-icon" />
      </div>
    </Link>
  );
};
