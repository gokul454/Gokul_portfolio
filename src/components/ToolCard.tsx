import React from 'react';
import type { ToolItem } from '../data/portfolioData';
import { ToolIcon } from './ToolIcon';
import './ToolCard.css';

interface ToolCardProps {
  tool: ToolItem;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <a
      href={tool.link || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="tool-card"
    >
      <div className="tool-icon-frame">
        <ToolIcon slug={tool.slug} className="tool-vector-icon" />
      </div>
      <div className="tool-content">
        <h3 className="tool-title">{tool.title}</h3>
        <p className="tool-desc">{tool.description}</p>
      </div>
    </a>
  );
};
