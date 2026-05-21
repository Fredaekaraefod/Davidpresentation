import React from 'react';
import { Polaroid, StickyNote, BrowserMockup } from '../components/Placeholders';

export const Slide11 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-yellow)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-red)', marginBottom: '2rem' }}>
        Story 2
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)' }}>
        Owen.
      </h1>
    </div>
  </div>
);

export const Slide12 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-teal)', marginBottom: '1rem' }}>
        Story 2
      </div>
      <h1 className="text-large" style={{ color: 'var(--color-charcoal)' }}>
        A mobile app to find<br />parties near you.
      </h1>
    </div>
  </div>
);

export const Slide13 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-orange)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>
        Story 2
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)' }}>
        My advice?
      </h1>
      <div style={{ backgroundColor: 'var(--color-cream)', padding: '2rem 4rem', borderRadius: '20px', transform: 'rotate(2deg)', marginTop: '2rem' }}>
        <h1 className="text-huge" style={{ color: 'var(--color-red)' }}>"Instagram."</h1>
      </div>
    </div>
  </div>
);

export const Slide14 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
    <div className="dotted-bg" style={{ opacity: 0.05, backgroundImage: 'radial-gradient(white 1px, transparent 1px)' }}></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-yellow)', marginBottom: '1rem' }}>
        Story 2
      </div>
      <h2 className="text-large" style={{ color: 'var(--color-cream)', marginBottom: '3rem' }}>
        Do you know what happened next?
      </h2>
      <h2 className="text-large" style={{ color: 'var(--color-teal)', opacity: 0.9 }}>
        A client from overseas asked for<br />exactly what he'd already built.
      </h2>
    </div>
  </div>
);

export const Slide15 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-teal)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-cream)', marginBottom: '1rem' }}>
        Story 2
      </div>
      <h1 className="text-large" style={{ color: 'var(--color-charcoal)' }}>
        He charged them
      </h1>
      <h1 className="text-huge" style={{ color: 'var(--color-yellow)', fontSize: '15rem', marginTop: '1rem' }}>
        $800
      </h1>
    </div>
  </div>
);
