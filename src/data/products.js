export const products = [
  // 📱 Smartphones
  {
    id: "p1",
    name: "Watermelon wPhone 17",
    category: "Smartphones",
    price: 89999,
    image: "📱",
    rating: 4.9,
    reviews: 1240,
    specs: {
      "Display": "6.1-inch Super Retina XDR OLED",
      "Processor": "A18 Ultra chip",
      "Camera": "200MP Main, 12MP Ultra Wide",
      "Battery": "All-day battery life (up to 20 hours video playback)"
    },
    fakeReviews: [
      { user: "TechGuru99", text: "The camera is absolutely insane. Best phone I've ever owned." },
      { user: "MinimalistMike", text: "Sleek, fast, and does exactly what I need without the bulk." },
      { user: "GamerPro", text: "Zero lag during intense sessions. A beast of a device." }
    ]
  },
  {
    id: "p2",
    name: "Watermelon wPhone 17 Pro",
    category: "Smartphones",
    price: 109999,
    image: "📱",
    rating: 4.9,
    reviews: 850,
    specs: { "Display": "6.7-inch", "Processor": "A18 Pro", "Camera": "Triple Lens" }
  },
  {
    id: "p3",
    name: "Watermelon wBudget X1",
    category: "Smartphones",
    price: 24999,
    image: "📱",
    rating: 4.4,
    reviews: 320,
    specs: { "Display": "6.1-inch LCD", "Processor": "A15", "Camera": "12MP Single" }
  },
  {
    id: "p4",
    name: "RealTech Nova 5",
    category: "Smartphones",
    price: 34999,
    image: "📱",
    rating: 4.3,
    reviews: 210,
    specs: { "Display": "6.5-inch AMOLED", "Processor": "Snapdragon 7", "Camera": "64MP Main" }
  },
  {
    id: "p5",
    name: "Samsung Orion S25",
    category: "Smartphones",
    price: 79999,
    image: "📱",
    rating: 4.7,
    reviews: 950,
    specs: { "Display": "6.2-inch Dynamic AMOLED", "Processor": "Exynos 2400", "Camera": "50MP Triple" }
  },

  // 📷 Cameras & Accessories
  {
    id: "p6",
    name: "Sony ZV-E10 II",
    category: "Cameras & Accessories",
    price: 65000,
    image: "📷",
    rating: 4.8,
    reviews: 430,
    specs: { "Sensor": "APS-C", "Resolution": "24.2 MP", "Lens": "Interchangeable" }
  },
  {
    id: "p7",
    name: "DJI Osmo Pocket 4",
    category: "Cameras & Accessories",
    price: 32000,
    image: "🎥",
    rating: 4.7,
    reviews: 620,
    specs: { "Gimbal": "3-Axis", "Resolution": "4K 120fps", "Sensor": "1-inch" }
  },
  {
    id: "p8",
    name: "Moment Lens Kit for wPhone",
    category: "Cameras & Accessories",
    price: 8999,
    image: "🔍",
    rating: 4.5,
    reviews: 180,
    specs: { "Type": "Macro & Telephoto", "Mount": "M-Series", "Material": "Aerospace Grade Metal" }
  },
  {
    id: "p9",
    name: "GorillaPod Flexible Tripod",
    category: "Cameras & Accessories",
    price: 2999,
    image: "🗼",
    rating: 4.6,
    reviews: 1150,
    specs: { "Capacity": "3kg", "Legs": "Flexible joints", "Mount": "Standard 1/4\"-20" }
  },
  {
    id: "p10",
    name: "SanDisk 1TB Portable SSD",
    category: "Cameras & Accessories",
    price: 12999,
    image: "💽",
    rating: 4.8,
    reviews: 2400,
    specs: { "Speed": "Up to 1050MB/s", "Interface": "USB 3.2 Gen 2", "Durability": "Drop Resistant" }
  },

  // 💻 Laptops & Tablets
  {
    id: "p11",
    name: "Watermelon MacPad Pro 14",
    category: "Laptops & Tablets",
    price: 149999,
    image: "💻",
    rating: 4.9,
    reviews: 890,
    specs: { "Processor": "M3 Pro", "RAM": "18GB Unified", "Storage": "512GB SSD" }
  },
  {
    id: "p12",
    name: "Dell XPS 13",
    category: "Laptops & Tablets",
    price: 110000,
    image: "💻",
    rating: 4.7,
    reviews: 560,
    specs: { "Processor": "Intel Core i7", "RAM": "16GB", "Storage": "512GB SSD" }
  },
  {
    id: "p13",
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Laptops & Tablets",
    price: 125000,
    image: "💻",
    rating: 4.8,
    reviews: 420,
    specs: { "Processor": "Intel Core i7", "RAM": "16GB", "Keyboard": "Spill-resistant" }
  },
  {
    id: "p14",
    name: "Watermelon wTab S2",
    category: "Laptops & Tablets",
    price: 59999,
    image: "📱",
    rating: 4.6,
    reviews: 310,
    specs: { "Display": "11-inch Liquid Retina", "Processor": "M1", "Storage": "64GB" }
  },
  {
    id: "p15",
    name: "iPad Air M2",
    category: "Laptops & Tablets",
    price: 74900,
    image: "📱",
    rating: 4.8,
    reviews: 1200,
    specs: { "Display": "10.9-inch Liquid Retina", "Processor": "M2", "Storage": "128GB" }
  },

  // 🎮 Gaming
  {
    id: "p16",
    name: "PlayStation 5 Slim",
    category: "Gaming",
    price: 54990,
    image: "🎮",
    rating: 4.9,
    reviews: 3500,
    specs: { "Storage": "1TB SSD", "Resolution": "4K 120Hz", "Drive": "Disc Drive included" }
  },
  {
    id: "p17",
    name: "Xbox Series X",
    category: "Gaming",
    price: 52990,
    image: "🎮",
    rating: 4.8,
    reviews: 2800,
    specs: { "Storage": "1TB Custom NVMe SSD", "Resolution": "True 4K", "Performance": "12 TFLOPS" }
  },
  {
    id: "p18",
    name: "Razer DeathAdder V3",
    category: "Gaming",
    price: 5999,
    image: "🖱️",
    rating: 4.7,
    reviews: 950,
    specs: { "Sensor": "30K Optical", "Weight": "59g", "Switches": "Optical Gen-3" }
  },
  {
    id: "p19",
    name: "ASUS ROG Phone 8",
    category: "Gaming",
    price: 79999,
    image: "📱",
    rating: 4.6,
    reviews: 420,
    specs: { "Display": "165Hz AMOLED", "Processor": "Snapdragon 8 Gen 3", "Cooling": "GameCool 8" }
  },
  {
    id: "p20",
    name: "Logitech G Pro X Headset",
    category: "Gaming",
    price: 8999,
    image: "🎧",
    rating: 4.7,
    reviews: 1100,
    specs: { "Drivers": "50mm PRO-G", "Mic": "Blue VO!CE", "Surround": "DTS Headphone:X 2.0" }
  },

  // 🎧 Audio
  {
    id: "p21",
    name: "Sony WH-1000XM6",
    category: "Audio",
    price: 29990,
    image: "🎧",
    rating: 4.8,
    reviews: 1800,
    specs: { "ANC": "Industry-leading", "Battery": "30 hours", "Bluetooth": "5.3 with LDAC" }
  },
  {
    id: "p22",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    price: 24900,
    image: "🎧",
    rating: 4.9,
    reviews: 4200,
    specs: { "ANC": "Active Noise Cancellation", "Audio": "Spatial Audio", "Chip": "H3" }
  },
  {
    id: "p23",
    name: "Bose QuietComfort 45",
    category: "Audio",
    price: 22000,
    image: "🎧",
    rating: 4.7,
    reviews: 1500,
    specs: { "ANC": "Acoustic Noise Cancelling", "Battery": "24 hours", "Fit": "Over-ear" }
  },
  {
    id: "p24",
    name: "JBL Flip 7",
    category: "Audio",
    price: 9999,
    image: "🔊",
    rating: 4.6,
    reviews: 2100,
    specs: { "Waterproof": "IP67", "Battery": "12 hours", "Power": "20W RMS" }
  },
  {
    id: "p25",
    name: "Sennheiser HD 560S",
    category: "Audio",
    price: 14999,
    image: "🎧",
    rating: 4.8,
    reviews: 650,
    specs: { "Type": "Open-back", "Impedance": "120 Ohms", "Frequency": "6 Hz - 38 kHz" }
  },

  // 🏋️ Fitness & Lifestyle
  {
    id: "p26",
    name: "Apple Watch Series 10",
    category: "Fitness & Lifestyle",
    price: 44900,
    image: "⌚",
    rating: 4.9,
    reviews: 3100,
    specs: { "Display": "Always-On Retina", "Sensors": "ECG, Blood Oxygen", "Water Resistant": "50m" }
  },
  {
    id: "p27",
    name: "Garmin Fenix 8",
    category: "Fitness & Lifestyle",
    price: 89990,
    image: "⌚",
    rating: 4.8,
    reviews: 890,
    specs: { "Battery": "Up to 28 days", "GPS": "Multi-band GNSS", "Durability": "MIL-STD-810" }
  },
  {
    id: "p28",
    name: "Fitbit Charge 6",
    category: "Fitness & Lifestyle",
    price: 12999,
    image: "⌚",
    rating: 4.5,
    reviews: 1400,
    specs: { "Sensors": "Heart Rate, EDA", "Battery": "7 days", "Integration": "Google Apps" }
  },
  {
    id: "p29",
    name: "Whoop 4.0 Strap",
    category: "Fitness & Lifestyle",
    price: 8999,
    image: "📿",
    rating: 4.6,
    reviews: 750,
    specs: { "Tracking": "Strain, Recovery, Sleep", "Battery": "5 days", "Design": "Screen-free" }
  },
  {
    id: "p30",
    name: "Noise ColorFit Pro 5",
    category: "Fitness & Lifestyle",
    price: 3499,
    image: "⌚",
    rating: 4.2,
    reviews: 5200,
    specs: { "Display": "1.85-inch AMOLED", "Tracking": "100+ Sports modes", "Battery": "7 days" }
  }
];
