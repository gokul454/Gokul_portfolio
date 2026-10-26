import React from 'react';
import { ToolCard } from '../components/ToolCard';
import { toolsData } from '../data/portfolioData';

export const ToolsPage: React.FC = () => {
  return (
    <div className="content-section">
      <div className="section-header">
        <h1 className="section-title">
          MY <span className="title-muted">STACK</span>
        </h1>
      </div>
      <div className="tools-grid">
        {toolsData.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
};
