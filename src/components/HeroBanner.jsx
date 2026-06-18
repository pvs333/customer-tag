import React, { useEffect, useState } from 'react';
import { useBehavior } from '../store/behaviorStore';
import { AD_VARIANTS } from '../data/adVariants';

export const HeroBanner = ({ setPage }) => {
  const { topTag, trackInteraction } = useBehavior();
  const ad = AD_VARIANTS[topTag] || AD_VARIANTS['default'];

  const handleCtaClick = () => {
    // Depending on the persona, maybe log something, but for now just navigate to wPhone 17 product page
    setPage({ type: 'product', id: 'p1' });
  };

  return (
    <div 
      className="relative w-full h-[400px] flex items-center justify-center overflow-hidden transition-all duration-400 cursor-pointer"
      style={{ backgroundColor: ad.accent, transition: 'background-color 400ms ease' }}
      onClick={() => setPage({ type: 'product', id: 'p1' })}
    >
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      
      {topTag !== 'default' && (
        <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
          Personalized based on your browsing
        </div>
      )}

      <div className="relative z-10 text-center text-white p-6 max-w-3xl">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-md transition-all duration-400">
          {ad.headline}
        </h1>
        <h2 className="text-2xl font-semibold mb-4 drop-shadow-md transition-all duration-400">
          {ad.subheadline}
        </h2>
        <p className="text-lg mb-8 drop-shadow-md transition-all duration-400">
          {ad.body}
        </p>
        <button 
          onClick={(e) => { e.stopPropagation(); handleCtaClick(); }}
          className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition shadow-lg"
        >
          {ad.cta}
        </button>
      </div>
    </div>
  );
};
