import React from 'react';
import { Polaroid, StickyNote, BrowserMockup } from '../components/Placeholders';
import { Star, Sparkles, ArrowDownRight, ArrowRight } from 'lucide-react';

export const Slide1 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-orange)' }}>
    <div className="dotted-bg"></div>
    <div style={{ position: 'absolute', top: '10%', left: '5%', zIndex: 10 }}>
      <StickyNote text="David Efod" color="yellow" style={{ transform: 'rotate(-5deg) scale(0.8)' }} />
    </div>
    
    <div style={{ position: 'absolute', bottom: '5%', right: '5%', zIndex: 10 }}>
      <img src="/images/slide_1_image_1.jpg" alt="David Efod" style={{ width: '400px', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', transform: 'rotate(5deg)' }} />
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative', zIndex: 2 }}>
      <h1 className="text-huge" style={{ textAlign: 'center', width: '80%' }}>
        <span className="highlight-marker" style={{ color: 'var(--color-charcoal)' }}>Revenue in</span>
        <br />Digital Products
      </h1>
    </div>
  </div>
);

export const Slide2 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '5rem', position: 'relative', justifyContent: 'center', alignItems: 'center' }}>
      <h1 className="text-large" style={{ maxWidth: '80%', lineHeight: '1.4', textAlign: 'center' }}>
        What can I say that will make you <span className="highlight-marker">see the reality</span> of how digital products can change your life?
      </h1>
    </div>
  </div>
);

export const Slide3 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-teal)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <h1 className="text-huge" style={{ color: 'var(--color-cream)', marginBottom: '3rem' }}>
        Let’s build a digital product and launch it
      </h1>
    </div>
  </div>
);

export const Slide4 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
    <div className="dotted-bg" style={{ opacity: 0.05, backgroundImage: 'radial-gradient(white 1px, transparent 1px)' }}></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <h1 className="text-huge" style={{ color: 'var(--color-red)', marginBottom: '1rem' }}>
        But no, we can’t do that. X
      </h1>
    </div>
  </div>
);

export const Slide5 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-yellow)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)' }}>I’m going to tell you 4 stories instead</h1>
      <div style={{ display: 'flex', gap: '3rem', marginTop: '4rem' }}>
        <StickyNote text="Story 1" color="orange" style={{ transform: 'rotate(-5deg)' }} />
        <StickyNote text="Story 2" color="blue" style={{ transform: 'rotate(2deg) translateY(20px)' }} />
        <StickyNote text="Story 3" color="cream" style={{ transform: 'rotate(8deg) translateY(-10px)' }} />
        <StickyNote text="Story 4" color="teal" style={{ transform: 'rotate(-3deg) translateY(10px)' }} />
      </div>
    </div>
  </div>
);
