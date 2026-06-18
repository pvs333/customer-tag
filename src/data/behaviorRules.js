export const behaviorRules = {
  // Page category visits
  "Cameras & Accessories": [
    { tag: "photographer", weight: 3 },
    { tag: "camera-enthusiast", weight: 2 }
  ],
  "Gaming": [
    { tag: "gamer", weight: 3 },
    { tag: "performance-seeker", weight: 2 }
  ],
  "Smartphones": [
    { tag: "spec-chaser", weight: 1 }
  ],
  "Budget Smartphones": [ // We will map the budget phone to this category implicitly or by ID
    { tag: "price-sensitive", weight: 3 },
    { tag: "value-seeker", weight: 2 }
  ],
  "Premium Smartphones": [ // Pro/Premium
    { tag: "premium-buyer", weight: 2 },
    { tag: "spec-chaser", weight: 1 }
  ],
  "Fitness & Lifestyle": [
    { tag: "fitness-junkie", weight: 2 },
    { tag: "health-conscious", weight: 1 }
  ],
  "Audio": [
    { tag: "music-lover", weight: 2 },
    { tag: "content-creator", weight: 1 }
  ],
  "Laptops & Tablets": [
    { tag: "productivity-focused", weight: 2 },
    { tag: "ecosystem-locked", weight: 1 }
  ],

  // Specific interactions mapped directly by interaction keys
  "interaction:specs_hover_3s": [{ tag: "spec-chaser", weight: 2 }],
  "interaction:specs_hover_6s": [{ tag: "benchmark-obsessed", weight: 3 }],
  "interaction:camera_sample_click": [{ tag: "photographer", weight: 3 }],
  "interaction:camera_section_4s": [{ tag: "camera-enthusiast", weight: 2 }],
  "interaction:price_pause_5s": [{ tag: "price-sensitive", weight: 2 }],
  "interaction:emi_click": [{ tag: "budget-conscious", weight: 3 }],
  "interaction:specs_scroll_fast": [{ tag: "minimalist", weight: 2 }],
  "interaction:review_hover_3s": [{ tag: "review-reader", weight: 1 }],
  "interaction:multiple_images_click": [{ tag: "researcher", weight: 2 }],
  "interaction:exchange_offer_hover": [{ tag: "value-seeker", weight: 2 }],
  
  // Homepage interactions
  "homepage:category_click_gaming": [{ tag: "gamer", weight: 2 }],
  "homepage:category_click_camera": [{ tag: "photographer", weight: 2 }],
  "homepage:time_90s": [{ tag: "heavy-researcher", weight: 1 }],
  "homepage:scroll_bottom": [{ tag: "thorough-browser", weight: 1 }]
};
