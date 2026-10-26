import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { blogData } from '../data/portfolioData';
import './BlogDetailPage.css';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = blogData.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="content-section not-found">
        <h2 className="section-title">ARTICLE NOT FOUND</h2>
        <p className="text-gray">The requested post does not exist.</p>
        <Link to="/blog" className="back-link">
          <ArrowLeft size={16} /> Back to thoughts
        </Link>
      </div>
    );
  }

  const formattedDate = (() => {
    try {
      if (!article.date) return '';
      const d = new Date(article.date);
      return isNaN(d.getTime()) ? article.date : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } catch {
      return article.date;
    }
  })();

  return (
    <article className="blog-detail-container">
      <Link to="/blog" className="back-link">
        <ArrowLeft size={16} /> Back to thoughts
      </Link>

      <header className="article-header">
        <h1 className="article-title">{article.title}</h1>
        <div className="article-meta">
          <span>{formattedDate}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
      </header>

      {article.image && (
        <div className="article-banner">
          <img src={article.image} alt={article.title} className="banner-img" />
        </div>
      )}

      <div className="article-body">
        {article.summary && (
          <p className="article-lead">{article.summary}</p>
        )}
        <div className="article-content">
          {article.content ? (
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          ) : (
            <p className="text-gray">
              Design is not just what it looks like and feels like. Design is how it works. By stripping away extraneous noise and focusing on the core purpose, we build digital products that endure.
            </p>
          )}
        </div>
      </div>
    </article>
  );
};
