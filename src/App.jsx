import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductGrid } from './components/ProductGrid';
import { ProductPage } from './components/ProductPage';
import { SignalPanel } from './components/SignalPanel';
import { useBehavior } from './store/behaviorStore';

function App() {
  const [page, setPage] = useState({ type: 'home' }); // { type: 'home' } | { type: 'product', id: 'p1' }
  const { trackHomepageAction } = useBehavior();

  // Track time on homepage (90s)
  useEffect(() => {
    let timer;
    if (page.type === 'home') {
      timer = setTimeout(() => {
        trackHomepageAction('time_90s');
      }, 90000);
    }
    return () => clearTimeout(timer);
  }, [page.type, trackHomepageAction]);

  // Track scroll to bottom of homepage
  useEffect(() => {
    if (page.type !== 'home') return;
    
    const handleScroll = () => {
      // Check if we are near the bottom
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
        trackHomepageAction('scroll_bottom');
        window.removeEventListener('scroll', handleScroll);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page.type, trackHomepageAction]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header setPage={setPage} />
      
      <main className="flex-1 flex flex-col">
        {page.type === 'home' ? (
          <>
            <HeroBanner setPage={setPage} />
            <ProductGrid setPage={setPage} />
          </>
        ) : (
          <ProductPage productId={page.id} setPage={setPage} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#232f3e] text-white text-center py-8 text-sm mt-auto">
        <div className="flex justify-center gap-8 mb-4">
          <span className="hover:underline cursor-pointer">Conditions of Use & Sale</span>
          <span className="hover:underline cursor-pointer">Privacy Notice</span>
          <span className="hover:underline cursor-pointer">Interest-Based Ads</span>
        </div>
        <div>© 2024, Watermelon Store. All rights reserved.</div>
      </footer>

      <SignalPanel />
    </div>
  );
}

export default App;
