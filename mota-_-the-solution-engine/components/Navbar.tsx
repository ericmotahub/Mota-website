
import React from 'react';
import { ViewType } from '../types';

interface NavbarProps {
  onLogoClick: () => void;
  onNavigate: (view: ViewType) => void;
  subtitle?: string;
}

const Navbar: React.FC<NavbarProps> = ({ onLogoClick, onNavigate, subtitle }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 lg:px-10 py-6 lg:py-8 flex justify-between items-center bg-gradient-to-b from-brand-dark/90 to-transparent backdrop-blur-md">
      <div 
        onClick={onLogoClick}
        className="flex items-center gap-4 cursor-pointer group"
      >
        {/* SVG Logo Reconstruction */}
        <div className="flex items-center gap-3">
          <svg 
            width="140" 
            height="40" 
            viewBox="0 0 280 80" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 lg:h-10 w-auto transition-transform group-hover:scale-105"
          >
            {/* Geometric Ring Icon */}
            <g transform="translate(40, 40)">
              {[...Array(8)].map((_, i) => (
                <rect
                  key={i}
                  x="-12"
                  y="-28"
                  width="24"
                  height="10"
                  rx="2"
                  fill="#FF8585"
                  transform={`rotate(${i * 45})`}
                />
              ))}
            </g>
            {/* mota text */}
            <text 
              x="85" 
              y="58" 
              fill="#FF8585" 
              style={{ 
                fontFamily: 'Inter, sans-serif', 
                fontWeight: 800, 
                fontSize: '62px', 
                letterSpacing: '-3px' 
              }}
            >
              mota
            </text>
            {/* Registered Trademark symbol */}
            <circle cx="265" cy="25" r="5" stroke="#FF8585" strokeWidth="1" />
            <text x="263" y="27.5" fill="#FF8585" style={{ fontSize: '6px', fontWeight: 'bold' }}>R</text>
          </svg>
          
          {subtitle && (
            <span className="text-gray-500 font-['Oswald'] font-light text-xl lg:text-2xl pt-1">
              / {subtitle}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-8">
        <button 
          onClick={() => onNavigate(ViewType.HOME)}
          className="hidden sm:block text-[10px] lg:text-xs uppercase tracking-[2px] font-semibold text-text-body hover:text-brand-pink transition-colors"
        >
          Home
        </button>
        <button 
          onClick={() => onNavigate(ViewType.FILMMAKERS)}
          className="hidden md:block text-[10px] lg:text-xs uppercase tracking-[2px] font-semibold text-text-body hover:text-brand-pink transition-colors"
        >
          Filmmakers
        </button>
        <button 
          onClick={() => onNavigate(ViewType.PARTNERS)}
          className="hidden md:block text-[10px] lg:text-xs uppercase tracking-[2px] font-semibold text-text-body hover:text-brand-pink transition-colors"
        >
          Partners
        </button>
        <button 
          onClick={() => onNavigate(ViewType.CREW)}
          className="hidden md:block text-[10px] lg:text-xs uppercase tracking-[2px] font-semibold text-text-body hover:text-brand-pink transition-colors"
        >
          Crew
        </button>
        <button 
          onClick={() => onNavigate(ViewType.LOGIN)}
          className="text-[11px] lg:text-[13px] uppercase tracking-[1px] border border-white/20 px-4 lg:px-6 py-2.5 rounded hover:border-brand-pink hover:text-brand-pink transition-all duration-300 ml-2"
        >
          Client Access
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
