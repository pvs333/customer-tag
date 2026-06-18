import React, { useEffect, useRef, useState } from 'react';
import { products } from '../data/products';
import { useBehavior } from '../store/behaviorStore';

export const ProductPage = ({ productId, setPage }) => {
  const { trackPageVisit, trackInteraction } = useBehavior();
  const product = products.find(p => p.id === productId);
  
  const [clickedImages, setClickedImages] = useState(new Set());
  
  // Refs for tracking elements
  const specsRef = useRef(null);
  const priceRef = useRef(null);
  const cameraRef = useRef(null);
  const reviewRef = useRef(null);

  // Timers
  const timers = useRef({});

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      trackPageVisit(product.category);
    }
    
    // Intersection Observers for view time & scroll behavior
    const createObserver = (ref, onEnter, onLeave) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            onEnter && onEnter();
          } else {
            onLeave && onLeave();
          }
        });
      }, { threshold: 0.5 });
      if (ref.current) observer.observe(ref.current);
      return observer;
    };

    // Track price pause (5s)
    const priceObs = createObserver(priceRef, 
      () => { timers.current.price = setTimeout(() => trackInteraction('price_pause_5s'), 5000); },
      () => { clearTimeout(timers.current.price); }
    );

    // Track camera section (4s)
    const cameraObs = createObserver(cameraRef,
      () => { timers.current.camera = setTimeout(() => trackInteraction('camera_section_4s'), 4000); },
      () => { clearTimeout(timers.current.camera); }
    );

    // Track fast scroll past specs (<1s)
    let specsEntryTime = 0;
    const specsObs = createObserver(specsRef,
      () => { specsEntryTime = Date.now(); },
      () => {
        if (specsEntryTime && Date.now() - specsEntryTime < 1000) {
          trackInteraction('specs_scroll_fast');
        }
      }
    );

    return () => {
      Object.values(timers.current).forEach(clearTimeout);
      priceObs.disconnect();
      cameraObs.disconnect();
      specsObs.disconnect();
    };
  }, [productId]);

  if (!product) return <div>Product not found</div>;

  const handleImageClick = (idx) => {
    const newSet = new Set(clickedImages).add(idx);
    setClickedImages(newSet);
    if (newSet.size >= 2 && clickedImages.size < 2) {
      trackInteraction('multiple_images_click');
    }
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb / Back */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-500">
        <span className="cursor-pointer hover:underline" onClick={() => setPage({ type: 'home' })}>Home</span> 
        {' > '} 
        <span>{product.category}</span>
        {' > '}
        <span className="text-gray-800">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Images */}
        <div>
          <div 
            className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center text-8xl mb-4 cursor-pointer"
            onClick={() => handleImageClick(0)}
          >
            {product.image}
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map(idx => (
              <div 
                key={idx} 
                className="w-20 h-20 bg-gray-200 rounded cursor-pointer flex items-center justify-center text-2xl hover:border-2 border-blue-500"
                onClick={() => handleImageClick(idx)}
              >
                {product.image}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center text-sm text-blue-500 mb-4">
            <span className="text-yellow-500 text-lg mr-1">{'★'.repeat(Math.round(product.rating))}</span>
            <span className="hover:underline cursor-pointer">{product.reviews} ratings</span>
          </div>

          <div ref={priceRef} className="border-t border-b py-4 mb-4">
            <div className="text-3xl text-red-600 font-semibold">₹{product.price.toLocaleString('en-IN')}</div>
            <div className="text-sm text-gray-500 mt-2">Inclusive of all taxes</div>
            
            <div className="mt-4 flex gap-4">
              <button 
                className="text-blue-600 font-semibold hover:underline"
                onClick={() => trackInteraction('emi_click')}
              >
                View EMI options
              </button>
              <div 
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
                onMouseEnter={() => {
                  timers.current.exchange = setTimeout(() => trackInteraction('exchange_offer_hover'), 500);
                }}
                onMouseLeave={() => clearTimeout(timers.current.exchange)}
              >
                Exchange offer available
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-2">Key Features</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {Object.entries(product.specs || {}).map(([k, v]) => (
                <li key={k}><b>{k}:</b> {v}</li>
              ))}
            </ul>
          </div>

          <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black font-bold py-3 rounded-full shadow-sm">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Camera Section (Mock for interactions) */}
      <div ref={cameraRef} className="max-w-7xl mx-auto px-4 mt-12 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Camera & Media</h2>
        <p className="mb-4">Experience the world like never before with our cutting-edge sensor technology.</p>
        <div 
          className="w-48 h-32 bg-blue-100 border border-blue-300 rounded flex items-center justify-center cursor-pointer text-blue-600 font-bold hover:bg-blue-200"
          onClick={() => trackInteraction('camera_sample_click')}
        >
          View Full Res Sample
        </div>
      </div>

      {/* Specs Section */}
      <div 
        ref={specsRef} 
        className="max-w-7xl mx-auto px-4 mt-12"
        onMouseEnter={() => {
          timers.current.specs3s = setTimeout(() => trackInteraction('specs_hover_3s'), 3000);
          timers.current.specs6s = setTimeout(() => trackInteraction('specs_hover_6s'), 6000);
        }}
        onMouseLeave={() => {
          clearTimeout(timers.current.specs3s);
          clearTimeout(timers.current.specs6s);
        }}
      >
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">Technical Specifications</h2>
        <table className="w-full text-sm">
          <tbody>
            {Object.entries(product.specs || {}).map(([k, v], i) => (
              <tr key={k} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="py-2 px-4 font-semibold w-1/3 border">{k}</td>
                <td className="py-2 px-4 border">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reviews Section */}
      <div 
        ref={reviewRef} 
        className="max-w-7xl mx-auto px-4 mt-12"
        onMouseEnter={() => {
          timers.current.reviews = setTimeout(() => trackInteraction('review_hover_3s'), 3000);
        }}
        onMouseLeave={() => clearTimeout(timers.current.reviews)}
      >
        <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
        <div className="space-y-4">
          {(product.fakeReviews || [
            { user: "Amazon Customer", text: "Great product, works as expected." },
            { user: "TechEnthusiast", text: "Good value for money." },
            { user: "VerifiedBuyer", text: "Arrived on time. Satisfied with the purchase." }
          ]).map((review, i) => (
            <div key={i} className="border-b pb-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white text-xs">
                  👤
                </div>
                <span className="font-semibold text-sm">{review.user}</span>
              </div>
              <div className="text-yellow-500 text-sm mb-1">★★★★★</div>
              <p className="text-sm">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
