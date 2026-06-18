import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { behaviorRules } from '../data/behaviorRules';
import { AD_VARIANTS } from '../data/adVariants';

const BehaviorContext = createContext();

export const useBehavior = () => useContext(BehaviorContext);

export const BehaviorProvider = ({ children }) => {
  const [weights, setWeights] = useState({});
  const [topTag, setTopTag] = useState('default');
  const sessionStartTime = useRef(Date.now());
  const homepageTimer = useRef(null);

  useEffect(() => {
    // Determine top tag whenever weights change
    const entries = Object.entries(weights).filter(([tag]) => AD_VARIANTS[tag]);
    if (entries.length === 0) {
      setTopTag('default');
      return;
    }
    const top = entries.sort((a, b) => b[1] - a[1])[0][0];
    setTopTag(top);
  }, [weights]);

  const addWeight = (tag, amount) => {
    setWeights(prev => ({
      ...prev,
      [tag]: (prev[tag] || 0) + amount
    }));
  };

  const trackEvent = (eventType, value) => {
    let rules = [];
    if (eventType === 'category_visit') {
      rules = behaviorRules[value] || [];
    } else if (eventType === 'interaction') {
      rules = behaviorRules[`interaction:${value}`] || [];
    } else if (eventType === 'homepage') {
      rules = behaviorRules[`homepage:${value}`] || [];
    }

    rules.forEach(rule => addWeight(rule.tag, rule.weight));
  };

  // Specific helpers
  const trackPageVisit = (category) => trackEvent('category_visit', category);
  const trackInteraction = (action) => trackEvent('interaction', action);
  const trackHomepageAction = (action) => trackEvent('homepage', action);

  // Global session trackers (e.g. time on homepage)
  useEffect(() => {
    // Only track 90s on homepage if we can detect it. 
    // We'll let the App/Header component call this if needed.
    return () => clearTimeout(homepageTimer.current);
  }, []);

  const resetSession = () => {
    setWeights({});
  };

  return (
    <BehaviorContext.Provider value={{
      weights,
      topTag,
      trackPageVisit,
      trackInteraction,
      trackHomepageAction,
      resetSession
    }}>
      {children}
    </BehaviorContext.Provider>
  );
};
