import React from 'react';
import { Polaroid, StickyNote } from '../components/Placeholders';

export const Slide6 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-orange)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-charcoal)', marginBottom: '2rem' }}>
        Story 1
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-red)' }}>
        Me.
      </h1>
    </div>
  </div>
);

export const Slide7 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'space-around', padding: '5rem' }}>
      <img src="/images/slide_7_image_1.jpg" style={{ maxHeight: '600px', borderRadius: '20px', transform: 'rotate(-3deg)' }} />
      <h1 className="text-huge" style={{ fontSize: '12rem', color: 'var(--color-yellow)' }}>
        2019
      </h1>
      <img src="/images/slide_7_image_2.png" style={{ maxHeight: '600px', borderRadius: '20px', transform: 'rotate(5deg)' }} />
    </div>
  </div>
);

export const Slide8 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-teal)', marginBottom: '1rem' }}>
        Story 1
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)', marginBottom: '3rem' }}>
        "The Secret Art<br />of Trading"
      </h1>
      <img src="/images/slide_8_image_1.png" style={{ maxHeight: '500px', borderRadius: '20px', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }} />
    </div>
  </div>
);

export const Slide9 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-teal)', marginBottom: '1rem' }}>
        Story 1
      </div>
      <h1 className="text-large" style={{ color: 'var(--color-charcoal)', marginBottom: '2rem' }}>
        "The Secret Art<br />of Trading"
      </h1>
      <div style={{ backgroundColor: 'var(--color-yellow)', padding: '2rem 4rem', borderRadius: '20px', transform: 'rotate(-2deg)' }}>
        <h2 className="text-large" style={{ color: 'var(--color-charcoal)' }}>Sales:</h2>
        <h1 className="text-huge" style={{ color: 'var(--color-red)' }}>₦1,000,000+</h1>
      </div>
      <h2 className="text-hand" style={{ color: 'var(--color-charcoal)', marginTop: '3rem', fontSize: '4rem' }}>
        from a book. From my head.
      </h2>
      <img src="/images/slide_9_image_1.png" style={{ position: 'absolute', bottom: '10%', right: '10%', maxHeight: '400px', transform: 'rotate(5deg)' }} />
    </div>
  </div>
);

export const Slide10 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-teal)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <h1 className="text-huge" style={{ color: 'var(--color-cream)' }}>
        That is story #1
      </h1>
    </div>
  </div>
);
