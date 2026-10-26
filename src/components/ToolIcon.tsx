import React from 'react';

interface ToolIconProps {
  slug: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ slug, className }) => {
  switch (slug) {
    case 'sharepoint-online':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#0078D4" />
          <path d="M14 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" fill="#24A1DE" opacity="0.8" />
          <path d="M20 13a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z" fill="#004E8C" opacity="0.9" />
          <path d="M10 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill="#70C5EB" />
          <circle cx="16" cy="18" r="3" fill="#ffffff" opacity="0.9" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} width="32" height="32">
          <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
          <g stroke="#61dafb" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="6" fill="#3178C6" />
          <path d="M16.5 12h-9v3h3v11h3.5V15h2.5V12z" fill="#ffffff" />
          <path d="M25 14.8c-.8-.6-1.8-1-3-1-2.2 0-3.5 1.1-3.5 2.7 0 1.6 1.1 2.3 2.8 2.9l.8.3c1.3.4 1.8.9 1.8 1.6 0 .9-.8 1.5-2.2 1.5-1.4 0-2.4-.6-3.1-1.4l-1.5 2.2c1.1 1.2 2.8 1.9 4.7 1.9 3.5 0 5.4-1.8 5.4-4.3 0-1.7-1-2.6-3.2-3.3l-.8-.3c-1.1-.4-1.6-.7-1.6-1.3 0-.7.7-1.2 1.8-1.2 1.1 0 1.9.4 2.5.9l1.2-2.1z" fill="#ffffff" />
        </svg>
      );

    case 'spfx':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#038387" />
          <path d="M10 8h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#005B60" opacity="0.6" />
          <path d="M12 12l-4 4 4 4m8-8l4 4-4 4m-3-9l-2 10" stroke="#00F0FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'power-automate':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#0066FF" />
          <path d="M8 12l8 8-8 8V12z" fill="#70B5FF" />
          <path d="M16 12l8 8-8 8V12z" fill="#ffffff" opacity="0.9" />
          <path d="M16 4l8 8-8 8V4z" fill="#0044B2" />
        </svg>
      );

    case 'microsoft-365':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#232733" />
          <path d="M8 8h7v7H8V8z" fill="#F25022" />
          <path d="M17 8h7v7h-7V8z" fill="#7FBA00" />
          <path d="M8 17h7v7H8v-7z" fill="#00A4EF" />
          <path d="M17 17h7v7h-7v-7z" fill="#FFB900" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#1f2d24" />
          <path d="M16 6l9 5.2v10.4L16 26.8l-9-5.2V11.2L16 6z" fill="#339933" />
          <path d="M16 10l5 3v6l-5 3-5-3v-6l5-3z" fill="#ffffff" opacity="0.8" />
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#1E2024" />
          <text x="16" y="21" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">EX</text>
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#132418" />
          <path d="M16 6c0 0-5 5.5-5 10.5 0 3.5 2.5 6.5 5 7.5 2.5-1 5-4 5-7.5C21 11.5 16 6 16 6z" fill="#47A248" />
          <path d="M16 6v18c.2 0 5-3.8 5-7.5C21 11.5 16 6 16 6z" fill="#499D4A" opacity="0.8" />
          <path d="M16 23.5v2.5" stroke="#47A248" strokeWidth="1.5" />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#241B12" />
          <path d="M8 22l2.5-14 3.5 5.5-6 8.5z" fill="#FFA000" />
          <path d="M14 13.5l2.5-4.5 7.5 13H8l6-8.5z" fill="#FFCA28" />
          <path d="M17.5 22L16 9l8 13H17.5z" fill="#F57C00" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#2E1C1A" />
          <path d="M24 14l-8-8a2 2 0 0 0-2.8 0L6 13.2a2 2 0 0 0 0 2.8l8 8a2 2 0 0 0 2.8 0L24 16.8a2 2 0 0 0 0-2.8z" fill="#F05032" />
          <circle cx="16" cy="16" r="2" fill="#ffffff" />
          <circle cx="12" cy="12" r="1.5" fill="#ffffff" />
          <circle cx="19" cy="19" r="1.5" fill="#ffffff" />
        </svg>
      );

    case 'tailwind-css':
      return (
        <svg viewBox="0 0 32 32" className={className} width="32" height="32" fill="none">
          <rect width="32" height="32" rx="8" fill="#10252D" />
          <path d="M12 14c1-2 2.5-3 4.5-3 3 0 3.8 2.2 4.5 3.7.6 1.2 1.3 2.3 3 2.3 2 0 3-1 4-3-1 2-2.5 3-4.5 3-3 0-3.8-2.2-4.5-3.7-.6-1.2-1.3-2.3-3-2.3-2 0-3 1-4 3zm-6 6c1-2 2.5-3 4.5-3 3 0 3.8 2.2 4.5 3.7.6 1.2 1.3 2.3 3 2.3 2 0 3-1 4-3-1 2-2.5 3-4.5 3-3 0-3.8-2.2-4.5-3.7-.6-1.2-1.3-2.3-3-2.3-2 0-3 1-4 3z" fill="#06B6D4" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="m9 8 6 4-6 4Z" />
        </svg>
      );
  }
};
