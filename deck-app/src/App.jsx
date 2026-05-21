import React, { useState, useEffect } from 'react';
import { Slide1, Slide2, Slide3, Slide4, Slide5 } from './slides/SlideGroup1';
import { Slide6, Slide7, Slide8, Slide9, Slide10 } from './slides/SlideGroup2';
import { Slide11, Slide12, Slide13, Slide14, Slide15 } from './slides/SlideGroup3';
import { Slide16, Slide17, Slide18, Slide19, Slide20 } from './slides/SlideGroup4';
import { Slide21, Slide22, Slide23, Slide24, Slide25, Slide26 } from './slides/SlideGroup5';

const SLIDES = [
  Slide1, Slide2, Slide3, Slide4, Slide5,
  Slide6, Slide7, Slide8, Slide9, Slide10,
  Slide11, Slide12, Slide13, Slide14, Slide15,
  Slide16, Slide17, Slide18, Slide19, Slide20,
  Slide21, Slide22, Slide23, Slide24, Slide25, Slide26
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const scaleX = window.innerWidth / 1920;
      const scaleY = window.innerHeight / 1080;
      setScale(Math.min(0.95, scaleX, scaleY));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter') {
        setCurrentSlide((prev) => Math.min(prev + 1, SLIDES.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [SLIDES.length]);

  return (
    <>
      <div className="presentation">
        {SLIDES.map((SlideComponent, index) => (
          <div 
            key={index} 
            className={`slide-wrapper ${index === currentSlide ? 'active' : ''}`}
            style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
          >
            <SlideComponent />
          </div>
        ))}
      </div>
      
      <div className="slide-controls">
        Slide {currentSlide + 1} of {SLIDES.length}
        <span className="print-hint">(Use arrows to navigate • Ctrl+P to export all)</span>
      </div>
    </>
  );
}

export default App;
