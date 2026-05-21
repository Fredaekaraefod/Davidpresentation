import React from 'react';
import './Placeholders.css';
import { Camera } from 'lucide-react';

export const Polaroid = ({ text, style, className = '' }) => (
  <div className={`comp-polaroid ${className}`} style={style}>
    <div className="comp-polaroid-tape"></div>
    <div className="comp-polaroid-image">
      <Camera size={64} className="comp-polaroid-icon" color="#ccc" />
    </div>
    <div className="comp-polaroid-text">{text}</div>
  </div>
);

export const BrowserMockup = ({ text, style, className = '' }) => (
  <div className={`comp-browser ${className}`} style={style}>
    <div className="comp-browser-header">
      <div className="comp-browser-dots">
        <span></span><span></span><span></span>
      </div>
    </div>
    <div className="comp-browser-content">
      <span>{text}</span>
    </div>
  </div>
);

export const StickyNote = ({ text, color = 'yellow', style, className = '' }) => (
  <div className={`comp-sticky color-${color} ${className}`} style={style}>
    <div className="comp-sticky-pin"></div>
    {text}
  </div>
);

export const MobileMockup = ({ text, style, className = '' }) => (
  <div className={`comp-mobile ${className}`} style={style}>
    <div className="comp-mobile-notch"></div>
    <div className="comp-mobile-content">
      <span>{text}</span>
    </div>
  </div>
);

export const ScrapbookImage = ({ text, style, className = '' }) => (
  <div className={`comp-scrapbook ${className}`} style={style}>
    <div className="comp-scrapbook-tape top-left"></div>
    <div className="comp-scrapbook-tape bottom-right"></div>
    <div className="comp-scrapbook-content">
      <span>{text}</span>
    </div>
  </div>
);
