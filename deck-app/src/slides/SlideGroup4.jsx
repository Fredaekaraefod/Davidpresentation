import React from 'react';
import { Polaroid, StickyNote, BrowserMockup } from '../components/Placeholders';

export const Slide16 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-cream)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-teal)', marginBottom: '2rem' }}>
        Story 3
      </div>
      <h1 className="text-large" style={{ color: 'var(--color-charcoal)' }}>
        There’s still some time, so I’m going to tell you story 3.
      </h1>
    </div>
  </div>
);

export const Slide17 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-yellow)' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-red)', marginBottom: '1rem' }}>
        Story 3
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-charcoal)' }}>
        This story is also about Owen
      </h1>
    </div>
  </div>
);

export const Slide18 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-orange)' }}>
    <div className="dotted-bg"></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>
        Story 3
      </div>
      <h1 className="text-huge" style={{ color: 'var(--color-red)', fontSize: '15rem', marginBottom: '2rem' }}>
        ALX
      </h1>
      <img src="/images/slide_18_image_1.png" style={{ maxHeight: '400px', borderRadius: '20px', boxShadow: '0 15px 35px rgba(0,0,0,0.2)' }} />
    </div>
  </div>
);

export const Slide19 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
    <div className="dotted-bg" style={{ opacity: 0.05, backgroundImage: 'radial-gradient(white 1px, transparent 1px)' }}></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-yellow)', marginBottom: '1rem' }}>
        Story 3
      </div>
      <div style={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'center', gap: '5rem' }}>
        <div style={{ flex: 1, textAlign: 'right' }}>
          <h1 className="text-large" style={{ color: 'var(--color-yellow)', marginBottom: '2rem' }}>ALX final project.</h1>
          <h2 className="text-large" style={{ color: 'var(--color-cream)', marginBottom: '1rem' }}>Upload your photo.</h2>
          <h2 className="text-large" style={{ color: 'var(--color-cream)', marginBottom: '3rem' }}>Get a branded background.</h2>
          <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-teal)' }}>
            Simple. But it existed.
          </div>
        </div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <img src="/images/slide_19_image_1.png" style={{ maxHeight: '500px', borderRadius: '20px', transform: 'rotate(-2deg)' }} />
        </div>
      </div>
    </div>
  </div>
);

export const Slide20 = () => (
  <div className="slide" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
    <div className="dotted-bg" style={{ opacity: 0.05, backgroundImage: 'radial-gradient(white 1px, transparent 1px)' }}></div>
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', padding: '5rem', textAlign: 'center' }}>
      <div className="text-hand" style={{ fontSize: '3rem', color: 'var(--color-yellow)', marginBottom: '1rem' }}>
        Story 3
      </div>
      <div style={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'center', gap: '5rem' }}>
        <div style={{ flex: 1, textAlign: 'right' }}>
          <h1 className="text-large" style={{ color: 'var(--color-yellow)', marginBottom: '2rem' }}>ALX final project.</h1>
          <h2 className="text-large" style={{ color: 'var(--color-cream)', marginBottom: '1rem' }}>Upload your photo.</h2>
          <h2 className="text-large" style={{ color: 'var(--color-cream)', marginBottom: '3rem' }}>Get a branded background.</h2>
          <div className="text-hand" style={{ fontSize: '4rem', color: 'var(--color-teal)' }}>
            Simple. But it existed.
          </div>
        </div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <img src="/images/slide_20_image_1.png" style={{ maxHeight: '500px', borderRadius: '20px', transform: 'rotate(2deg)' }} />
        </div>
      </div>
    </div>
  </div>
);
