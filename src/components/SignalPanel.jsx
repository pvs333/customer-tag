import React, { useState } from 'react';
import { useBehavior } from '../store/behaviorStore';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const SignalPanel = () => {
  const { weights } = useBehavior();
  const [collapsed, setCollapsed] = useState(false);

  // Get top 5 tags
  const topTags = Object.entries(weights)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxWeight = topTags.length > 0 ? topTags[0][1] : 1;

  if (Object.keys(weights).length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-[#1a1a1a] text-green-400 font-mono text-xs rounded-md shadow-2xl border border-green-900 w-64 z-50 overflow-hidden">
      <div 
        className="flex items-center justify-between p-2 bg-[#2a2a2a] cursor-pointer hover:bg-[#333]"
        onClick={() => setCollapsed(!collapsed)}
      >
        <span className="font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          Live signal panel
        </span>
        {collapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </div>
      
      {!collapsed && (
        <div className="p-3">
          {topTags.map(([tag, weight]) => (
            <div key={tag} className="mb-2 last:mb-0">
              <div className="flex justify-between mb-1">
                <span>{tag}</span>
                <span>{weight}</span>
              </div>
              <div className="w-full bg-gray-800 h-1.5 rounded overflow-hidden">
                <div 
                  className="bg-green-500 h-full transition-all duration-500" 
                  style={{ width: `${(weight / maxWeight) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
          {topTags.length === 0 && (
            <div className="text-gray-500 italic">No signals tracked yet...</div>
          )}
        </div>
      )}
    </div>
  );
};
