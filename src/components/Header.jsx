import React from 'react';
import { Search, ShoppingCart, Menu } from 'lucide-react';
import { useBehavior } from '../store/behaviorStore';

export const Header = ({ setPage }) => {
  const { trackHomepageAction } = useBehavior();

  const handleCategoryClick = (catName) => {
    if (catName === 'Gaming') trackHomepageAction('category_click_gaming');
    if (catName === 'Cameras') trackHomepageAction('category_click_camera');
  };

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-50">
      <div className="flex items-center px-4 py-2 gap-4">
        {/* Logo */}
        <div 
          className="text-2xl font-bold text-red-500 cursor-pointer flex items-center gap-1"
          onClick={() => setPage({ type: 'home' })}
        >
          🍉 Watermelon
        </div>

        {/* Search Bar */}
        <div className="flex-1 hidden sm:flex">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full px-4 py-2 text-black rounded-l-md focus:outline-none"
          />
          <button className="bg-[#febd69] text-black px-4 py-2 rounded-r-md hover:bg-[#f3a847] transition-colors">
            <Search size={20} />
          </button>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <div className="hidden md:flex flex-col cursor-pointer">
            <span className="text-xs text-gray-300">Hello, sign in</span>
            <span>Accounts & Lists</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            <ShoppingCart size={24} />
            <span className="font-bold text-[#febd69]">0</span>
          </div>
        </div>
      </div>

      {/* Categories Nav */}
      <div className="bg-[#232f3e] px-4 py-2 flex items-center gap-4 text-sm overflow-x-auto whitespace-nowrap">
        <button className="flex items-center gap-1 font-bold hover:outline outline-1 p-1">
          <Menu size={16} /> All
        </button>
        <span onClick={() => handleCategoryClick('Gaming')} className="cursor-pointer hover:outline outline-1 p-1">Gaming</span>
        <span onClick={() => handleCategoryClick('Cameras')} className="cursor-pointer hover:outline outline-1 p-1">Cameras</span>
        <span className="cursor-pointer hover:outline outline-1 p-1">Mobiles</span>
        <span className="cursor-pointer hover:outline outline-1 p-1">Laptops</span>
        <span className="cursor-pointer hover:outline outline-1 p-1">Audio</span>
        <span className="cursor-pointer hover:outline outline-1 p-1">Fitness</span>
      </div>
    </header>
  );
};
