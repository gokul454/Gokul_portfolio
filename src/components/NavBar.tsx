import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Folder, Briefcase, Wrench, Edit3 } from 'lucide-react';
import './NavBar.css';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { name: 'Home', path: '/', icon: <Home size={18} /> },
  { name: 'Projects', path: '/projects', icon: <Folder size={18} /> },
  { name: 'Experience', path: '/experience', icon: <Briefcase size={18} /> },
  { name: 'Tools', path: '/tools', icon: <Wrench size={18} /> },
  { name: 'Thoughts', path: '/blog', icon: <Edit3 size={18} /> }
];

export const NavBar: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <nav className="navbar-container" aria-label="Main Navigation">
      <div className="navbar-pill">
        {navItems.map((item) => (
          <div
            key={item.name}
            className="nav-item-wrapper"
            onMouseEnter={() => setHoveredItem(item.name)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {hoveredItem === item.name && (
              <div className="nav-tooltip">
                {item.name}
              </div>
            )}
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              aria-label={item.name}
            >
              {item.icon}
            </NavLink>
          </div>
        ))}
      </div>
    </nav>
  );
};
