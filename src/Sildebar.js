import React, { useState } from 'react';

import './styles/sidebar.css';
const MENU = ['HOME', 'ABOUT', 'VISION', 'ARTIST', 'PROCESS', 'FAQ'];

export default function Sidebar() {
  const [active, setActive] = useState('HOME');
  return (
    <nav className="sidebar">
      {MENU.map(item => (
        <div
          key={item}
          className={`sidebar-item${active === item ? ' active' : ''}`}
          onClick={() => setActive(item)}
          style={{ width: 60, height: 170 }}
        >
          {active === item ? (
            <div className="sidebar-svg">
              <svg width="98" height="116" viewBox="0 0 98 116" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_d_781_1715)">
                  <path d="M4 0.875H64L94 54L64 107.125H4V0.875Z" fill="#4A7775"/>
                </g>
                <defs>
                  <filter id="filter0_d_781_1715" x="0" y="0.875" width="98" height="114.25" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dy="4"/>
                    <feGaussianBlur stdDeviation="2"/>
                    <feComposite in2="hardAlpha" operator="out"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_781_1715"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_781_1715" result="shape"/>
                  </filter>
                </defs>
              </svg>
              <span className="sidebar-label-active">{item}</span>
            </div>
          ) : (
            <span className="sidebar-label-inactive">{item}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
