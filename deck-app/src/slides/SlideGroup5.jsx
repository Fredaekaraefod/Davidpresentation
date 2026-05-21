import React from 'react';
import { Polaroid, StickyNote } from '../components/Placeholders';

export const Slide21 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-teal)', marginBottom: '1rem' }}>
        Story 3
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)' }}>
        Same idea.<br />Different client.
      </h1>
    </div>
  </div>
);

export const Slide22 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-teal)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-cream)', marginBottom: '1rem' }}>
        Story 3
      </div>
      <h1 className="text-large" style={{ color: 'var(--color-charcoal)' }}>
        He charged them
      </h1>
      <h1 className="text-huge" style={{ color: 'var(--color-yellow)', fontSize: '10rem', marginTop: '1rem' }}>
        $3,000
      </h1>
      <h2 className="text-hand" style={{ color: 'var(--color-cream)', marginTop: '2rem', fontSize: '3rem' }}>
        ≈ ₦6,000,000 · Age 24
      </h2>
    </div>
  </div>
);

export const Slide23 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-red)' }}>
    <div className="dotted-bg" style={{ opacity: 0.1 }}></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-yellow)', marginBottom: '2rem' }}>
        Story 4
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-cream)' }}>
        FINAL STORY
      </h1>
    </div>
  </div>
);

export const Slide24 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-orange)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-red)', marginBottom: '2rem' }}>
        Story 4
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)', fontSize: '15rem' }}>
        You.
      </h1>
    </div>
  </div>
);

export const Slide25 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <h1 className="text-large" style={{ color: 'var(--color-charcoal)', maxWidth: '80%', lineHeight: '1.4' }}>
        What do you believe in?<br />
        What are you <span className="highlight-marker">passionate</span> about?<br />
        What are you building that no one understands?
      </h1>
    </div>
  </div>
);

export const Slide26 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-yellow)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <h2 className="text-large" style={{ color: 'var(--color-charcoal)', marginBottom: '4rem' }}>
        It's better if they don't understand.
      </h2>
      <div style={{ display: 'flex', gap: '3rem' }}>
        <StickyNote text="Start Today." color="orange" style={{ transform: 'rotate(-5deg)' }} />
        <StickyNote text="Start Now." color="teal" style={{ transform: 'rotate(2deg) translateY(20px)' }} />
        <StickyNote text="Start Early." color="cream" style={{ transform: 'rotate(8deg) translateY(-10px)' }} />
      </div>
    </div>
  </div>
);
