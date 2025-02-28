
export interface SubCategory {
  id: string;
  name: string;
  iconUrl?: string;
  count?: number;
}

export interface MainCategory {
  id: string;
  name: string;
  iconUrl: string;
  subCategories: SubCategory[];
}

export const mainCategories: MainCategory[] = [
  {
    id: "home-domestic",
    name: "Home & Domestic Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1670/1670080.png",
    subCategories: [
      { id: "cook-chef", name: "Cook/Chef" },
      { id: "maid-housekeeping", name: "Maid/Housekeeping staff" },
      { id: "babysitter-nanny", name: "Babysitter/Nanny" },
      { id: "home-helper", name: "Home Helper/Domestic Helper" },
      { id: "carpenter", name: "Carpenter" },
      { id: "plumbing", name: "Plumber" },
      { id: "electrical", name: "Electrician" },
      { id: "painting", name: "Painter" },
      { id: "pest-control", name: "Pest Control Service" },
      { id: "gardening", name: "Gardener/Mali" },
      { id: "plant-nursery", name: "Plant Seller/Nursery Owner" },
      { id: "home-cleaning", name: "Home Cleaning Service" },
      { id: "sofa-carpet-cleaning", name: "Sofa/Carpet Cleaning Service" },
      { id: "security-guard", name: "Security Guard" },
      { id: "driver", name: "Driver/Chauffeur" },
      { id: "watchman", name: "Watchman/Gatekeeper" },
      { id: "handyman", name: "Handyman (for small repairs)" },
      { id: "waste-collector", name: "Waste Collector/Sanitation Worker" },
      { id: "helper", name: "Helper" }
    ]
  },
  {
    id: "repair-maintenance",
    name: "Repair & Maintenance Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1995/1995450.png",
    subCategories: [
      { id: "electrical-repair", name: "Electrical Repair Technician" },
      { id: "electronic-repair", name: "Electronic Repair Technician" },
      { id: "tv-repair", name: "TV Repair Technician" },
      { id: "ac-repair", name: "AC Repair & Service Technician" },
      { id: "washing-machine-repair", name: "Washing Machine Repair Technician" },
      { id: "refrigerator-repair", name: "Refrigerator Repair Technician" },
      { id: "water-purifier", name: "RO/Water Purifier Technician" },
      { id: "gas-stove-repair", name: "Gas Stove Repair Technician" },
      { id: "mobile-repair", name: "Mobile Repair Technician" },
      { id: "computer-repair", name: "Computer & Laptop Repair Technician" },
      { id: "cctv-repair", name: "CCTV Installation & Repair" },
      { id: "watch-repair", name: "Watch Repair Specialist" },
      { id: "bike-repair", name: "Bike Repair Mechanic" },
      { id: "car-mechanic", name: "Car Mechanic" },
      { id: "car-service", name: "Car Service & Detailing" },
      { id: "roadside-assistance", name: "Roadside Assistance" },
      { id: "towing-service", name: "Towing Service" }
    ]
  },
  {
    id: "digital-social",
    name: "Digital & Social Media Careers",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/6347/6347620.png",
    subCategories: [
      { id: "social-influencer", name: "Social Media Influencer" },
      { id: "content-creator", name: "Content Creator (YouTube, Instagram, TikTok)" },
      { id: "vlogger-blogger", name: "Vlogger/Blogger" },
      { id: "podcaster", name: "Podcaster" },
      { id: "digital-marketer", name: "Digital Marketer" },
      { id: "social-media-manager", name: "Social Media Manager" },
      { id: "meme-creator", name: "Meme Creator" },
      { id: "pr-specialist", name: "PR Specialist" },
      { id: "copywriter", name: "Copywriter" }
    ]
  },
  {
    id: "retail",
    name: "All Types of Shop Owners & Retailers",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2442/2442339.png",
    subCategories: [
      // Grocery & Food Shops
      { id: "grocery-store", name: "Kirana Store/Grocery Store Owner" },
      { id: "supermarket-owner", name: "Supermarket Owner" },
      { id: "dairy-shop", name: "Dairy Shop Owner" },
      { id: "milk-booth", name: "Milk Booth Owner" },
      { id: "ice-cream-shop", name: "Ice Cream Shop Owner" },
      { id: "bakery-owner", name: "Bakery/Pastry Shop Owner" },
      { id: "tea-stall", name: "Tea Stall/Chaiwala" },
      { id: "juice-shop", name: "Juice Shop Owner" },
      { id: "fast-food-stall", name: "Fast Food Stall Owner" },
      { id: "street-food", name: "Street Food Vendor" },
      
      // Clothing & Fashion Stores
      { id: "clothing-boutique", name: "Clothing Boutique Owner" },
      { id: "garment-store", name: "Readymade Garment Store Owner" },
      { id: "tailor-shop", name: "Tailor/Custom Clothing Shop Owner" },
      { id: "saree-store", name: "Saree & Traditional Wear Store Owner" },
      { id: "footwear-store", name: "Footwear/Shoe Shop Owner" },
      { id: "accessories-store", name: "Handbag & Accessories Store Owner" },
      
      // Electronics & Electrical Shops
      { id: "electronics-store", name: "Electronics Shop Owner" },
      { id: "mobile-shop", name: "Mobile Shop Owner" },
      { id: "computer-store", name: "Laptop & Computer Store Owner" },
      { id: "cctv-shop", name: "CCTV & Security Equipment Seller" },
      { id: "led-fan-shop", name: "LED Light & Fan Store Owner" },
      { id: "electrical-parts", name: "Electrical Parts Supplier" },
      { id: "solar-panel-shop", name: "Solar Panel Seller" },
      
      // Medical & Healthcare Stores
      { id: "pharmacy-owner", name: "Pharmacy/Chemist Owner" },
      { id: "ayurvedic-store", name: "Ayurvedic Store Owner" },
      { id: "homeopathy-store", name: "Homeopathy Medicine Store Owner" },
      { id: "optical-store", name: "Optical Store Owner" },
      { id: "medical-equipment", name: "Medical Equipment Supplier" },
      
      // Automobile & Bike Shops
      { id: "automobile-dealer", name: "Automobile Dealer (Car/Bike)" },
      { id: "used-car-dealer", name: "Used Car Dealer" },
      { id: "cycle-shop", name: "Cycle Shop Owner" },
      { id: "petrol-pump", name: "Petrol Pump Owner" },
      { id: "ev-charging", name: "EV Charging Station Owner" },
      { id: "auto-parts", name: "Auto Parts Seller" },
      { id: "tyre-shop", name: "Tyre Shop Owner" },
      { id: "battery-shop", name: "Battery Shop Owner" },
      
      // Home & Furniture Shops
      { id: "furniture-store", name: "Furniture Store Owner" },
      { id: "mattress-store", name: "Mattress & Bedding Store Owner" },
      { id: "home-decor", name: "Home Decor Store Owner" },
      { id: "kitchenware-store", name: "Kitchenware & Utensils Shop Owner" },
      { id: "hardware-store", name: "Hardware Store Owner" },
      { id: "sanitary-plumbing", name: "Sanitary Ware & Plumbing Store Owner" },
      { id: "tile-marble-shop", name: "Tile & Marble Shop Owner" },
      { id: "curtain-furnishing", name: "Curtain & Home Furnishing Store Owner" },
      
      // Jewelry & Accessories Shops
      { id: "jewelry-shop", name: "Jewelry Shop Owner" },
      { id: "artificial-jewelry", name: "Artificial Jewelry Shop Owner" },
      { id: "watch-store", name: "Watch Store Owner" },
      { id: "sunglasses-optical", name: "Sunglasses & Optical Store Owner" },
      
      // Books, Stationery & Printing Shops
      { id: "bookstore", name: "Bookstore Owner" },
      { id: "stationery-store", name: "Stationery & Office Supplies Store Owner" },
      { id: "gift-shop", name: "Gift Shop Owner" },
      { id: "printing-xerox", name: "Printing & Xerox Shop Owner" },
      { id: "banner-signboard", name: "Flex Banner & Signboard Printing Shop Owner" },
      
      // Pet & Agriculture Shops
      { id: "pet-shop", name: "Pet Shop Owner" },
      { id: "veterinary-medicine", name: "Veterinary Medicine Store Owner" },
      { id: "animal-feed", name: "Poultry & Animal Feed Store Owner" },
      { id: "agricultural-equipment", name: "Agricultural Equipment Store Owner" },
      { id: "seed-fertilizer", name: "Seed & Fertilizer Shop Owner" },
      
      // Miscellaneous Shops
      { id: "flower-shop", name: "Flower Shop Owner" },
      { id: "toy-shop", name: "Toy Shop Owner" },
      { id: "second-hand-shop", name: "Second-Hand Goods Seller" },
      { id: "pawn-shop", name: "Pawn Shop Owner" },
      { id: "scrap-dealer", name: "Scrap Dealer/Kabadiwala" }
    ]
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial Professions",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1830/1830839.png",
    subCategories: [
      // Manufacturers & Suppliers
      { id: "auto-parts-manufacturer", name: "Automobile Parts Manufacturer" },
      { id: "cycle-parts-manufacturer", name: "Cycle Parts Manufacturer" },
      { id: "plastic-factory", name: "Plastic Parts Factory Owner" },
      { id: "iron-rod-manufacturer", name: "Iron Rod Manufacturer" },
      { id: "steel-pipe-manufacturer", name: "Steel Pipe Manufacturer" },
      { id: "aluminum-fabrication", name: "Aluminum Fabrication Expert" },
      { id: "pvc-pipe-manufacturer", name: "PVC Pipe Manufacturer" },
      { id: "electrical-wire-manufacturer", name: "Electrical Wire & Cable Manufacturer" },
      { id: "ceramic-tiles-manufacturer", name: "Ceramic Tiles Manufacturer" },
      { id: "furniture-manufacturer", name: "Furniture Manufacturer" },
      { id: "textile-manufacturer", name: "Textile Manufacturer" },
      { id: "battery-manufacturer", name: "Battery Manufacturer" },
      { id: "paint-manufacturer", name: "Paint & Coating Manufacturer" },
      { id: "water-tank-manufacturer", name: "Water Tank Manufacturer" },
      { id: "footwear-manufacturer", name: "Footwear Manufacturer" },
      { id: "leather-goods-manufacturer", name: "Leather Goods Manufacturer" },
      { id: "food-processing", name: "Food Processing Unit Owner" },
      { id: "chemical-factory", name: "Chemical Factory Owner" },
      
      // Metal & Welding Works
      { id: "welding-specialist", name: "Welding Specialist" },
      { id: "blacksmith", name: "Blacksmith" },
      { id: "sheet-metal-fabricator", name: "Sheet Metal Fabricator" },
      { id: "steel-railing-manufacturer", name: "Steel Railing Manufacturer" },
      { id: "iron-gate-maker", name: "Iron Gate & Grill Maker" },
      
      // Construction Material & Suppliers
      { id: "cement-supplier", name: "Cement Supplier" },
      { id: "sand-brick-supplier", name: "Sand & Brick Supplier" },
      { id: "construction-equipment-rental", name: "Construction Equipment Rental" },
      { id: "ready-mix-concrete", name: "Ready-Mix Concrete Supplier" },
      
      // Electrical & Electronics Manufacturing
      { id: "mobile-parts-manufacturer", name: "Mobile Phone Parts Manufacturer" },
      { id: "led-manufacturer", name: "LED Light Manufacturer" },
      { id: "solar-panel-manufacturer", name: "Solar Panel Manufacturer" },
      { id: "cctv-equipment-supplier", name: "CCTV & Security Equipment Supplier" },
      
      // Chemical & Pharmaceutical Industry
      { id: "pharmaceutical-manufacturer", name: "Pharmaceutical Manufacturer" },
      { id: "fertilizer-manufacturer", name: "Fertilizer Manufacturer" },
      { id: "paint-coatings-manufacturer", name: "Paint & Coatings Manufacturer" }
    ]
  },
  {
    id: "entertainment",
    name: "Entertainment & Media Careers",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3163/3163478.png",
    subCategories: [
      { id: "actor", name: "Actor (Film, TV, Theatre, Web Series)" },
      { id: "model", name: "Model (Fashion, Commercial, Print, Fitness)" },
      { id: "singer", name: "Singer/Vocalist" },
      { id: "musician", name: "Musician" },
      { id: "film-director", name: "Film Director" },
      { id: "scriptwriter", name: "Scriptwriter" },
      { id: "voice-artist", name: "Voice-over Artist" },
      { id: "comedian", name: "Stand-up Comedian" },
      { id: "radio-jockey", name: "Radio Jockey (RJ)" }
    ]
  },
  {
    id: "healthcare",
    name: "Healthcare & Wellness",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3977/3977607.png",
    subCategories: [
      { id: "doctor", name: "Doctor" },
      { id: "dentist", name: "Dentist" },
      { id: "physiotherapist", name: "Physiotherapist" },
      { id: "ayurveda-practitioner", name: "Ayurveda Practitioner" },
      { id: "homeopathy-doctor", name: "Homeopathy Doctor" },
      { id: "nutritionist", name: "Nutritionist" },
      { id: "personal-trainer", name: "Personal Trainer" },
      { id: "mental-health-counselor", name: "Mental Health Counselor" },
      { id: "psychiatrist", name: "Psychiatrist" }
    ]
  },
  {
    id: "legal-financial",
    name: "Legal & Financial Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2942/2942499.png",
    subCategories: [
      { id: "lawyer", name: "Advocate/Lawyer" },
      { id: "accountant", name: "Chartered Accountant (CA)" },
      { id: "tax-consultant", name: "Tax Consultant" },
      { id: "financial-planner", name: "Financial Planner" },
      { id: "insurance-agent", name: "Insurance Agent" },
      { id: "stock-market-advisor", name: "Stock Market Advisor" },
      { id: "loan-consultant", name: "Loan Consultant" },
      { id: "real-estate", name: "Real Estate Agent" }
    ]
  },
  {
    id: "beauty",
    name: "Beauty & Grooming",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2977/2977175.png",
    subCategories: [
      { id: "hairstylist", name: "Hair Stylist/Barber" },
      { id: "beautician", name: "Beautician" },
      { id: "makeup-artist", name: "Bridal Makeup Artist" },
      { id: "mehndi-artist", name: "Mehndi Artist" },
      { id: "nail-artist", name: "Nail Artist" },
      { id: "tattoo-artist", name: "Tattoo Artist" }
    ]
  },
  {
    id: "events",
    name: "Event & Entertainment Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3163/3163478.png",
    subCategories: [
      { id: "wedding-planner", name: "Wedding Planner" },
      { id: "photographer", name: "Photographer" },
      { id: "videographer", name: "Videographer" },
      { id: "dj-music-band", name: "DJ/Music Band" },
      { id: "event-decorator", name: "Event Decorator" },
      { id: "caterer", name: "Caterer" },
      { id: "sound-lighting", name: "Sound & Lighting Technician" },
      { id: "anchor", name: "Anchor/Emcee" },
      { id: "florist", name: "Florist" }
    ]
  },
  {
    id: "agriculture",
    name: "Agriculture & Farming Professions",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2530/2530888.png",
    subCategories: [
      { id: "farmer", name: "Farmer" },
      { id: "poultry-farm", name: "Poultry Farm Owner" },
      { id: "dairy-farm", name: "Dairy Farm Owner" },
      { id: "beekeeper", name: "Beekeeper" },
      { id: "organic-food-seller", name: "Organic Food Seller" }
    ]
  },
  {
    id: "eco-friendly",
    name: "Sustainable & Eco-Friendly Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/4252/4252325.png",
    subCategories: [
      { id: "organic-farming-consultant", name: "Organic Farming Consultant" },
      { id: "urban-gardening", name: "Urban Gardening Expert" },
      { id: "solar-energy-consultant", name: "Solar Energy Consultant" },
      { id: "rainwater-harvesting", name: "Rainwater Harvesting Expert" }
    ]
  },
  {
    id: "machinery-heavy",
    name: "Machinery & Heavy Industries",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2906/2906274.png",
    subCategories: [
      { id: "cnc-operator", name: "CNC Machine Operator" },
      { id: "lathe-operator", name: "Lathe Machine Operator" },
      { id: "industrial-equipment", name: "Industrial Equipment Manufacturer" },
      { id: "heavy-machinery", name: "Heavy Machinery Supplier" },
      { id: "industrial-welder", name: "Industrial Welder" },
      { id: "foundry-worker", name: "Foundry Worker" },
      { id: "packaging-machinery", name: "Packaging Machinery Supplier" }
    ]
  },
  {
    id: "construction",
    name: "Construction & Renovation",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1669/1669341.png",
    subCategories: [
      { id: "architect", name: "Architect" },
      { id: "interior-designer", name: "Interior Designer" },
      { id: "civil-engineer", name: "Civil Engineer" },
      { id: "structural-engineer", name: "Structural Engineer" },
      { id: "contractor", name: "Contractor" },
      { id: "modular-kitchen", name: "Modular Kitchen Designer" }
    ]
  },
  {
    id: "technology",
    name: "Technology & Digital Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655566.png",
    subCategories: [
      { id: "software-developer", name: "Software Developer" },
      { id: "app-developer", name: "App Developer" },
      { id: "web-developer", name: "Web Developer" },
      { id: "cybersecurity", name: "Cybersecurity Expert" },
      { id: "it-support", name: "IT Support Specialist" }
    ]
  },
  {
    id: "graphic-design",
    name: "Graphic Design, Video Editing & Digital Arts",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1211/1211547.png",
    subCategories: [
      { id: "coreldraw-designer", name: "CorelDRAW Designer" },
      { id: "photoshop-editor", name: "Photoshop Editor" },
      { id: "illustrator-expert", name: "Adobe Illustrator Expert" },
      { id: "after-effects", name: "Adobe After Effects Specialist" },
      { id: "video-editor", name: "Video Editor" },
      { id: "animation-artist", name: "Animation Artist (2D, 3D)" },
      { id: "motion-graphics", name: "Motion Graphics Designer" },
      { id: "ui-ux-designer", name: "UI/UX Designer" },
      { id: "web-designer", name: "Web Designer" },
      { id: "graphic-designer", name: "Graphic Designer" },
      { id: "logo-designer", name: "Logo Designer" },
      { id: "infographic-designer", name: "Infographic Designer" },
      { id: "3d-modeler", name: "3D Modeler (Blender, Maya, 3ds Max)" },
      { id: "vfx-artist", name: "VFX Artist" },
      { id: "digital-illustrator", name: "Digital Illustrator" },
      { id: "dtp-operator", name: "DTP Operator (Desktop Publishing)" },
      { id: "printing-banner-designer", name: "Printing & Banner Designer" }
    ]
  }
];

// Helper function to get a main category by ID
export const getMainCategoryById = (categoryId: string): MainCategory | undefined => {
  return mainCategories.find(category => category.id === categoryId);
};

// Helper function to get a subcategory by ID
export const getSubCategoryById = (categoryId: string, subCategoryId: string): SubCategory | undefined => {
  const mainCategory = getMainCategoryById(categoryId);
  if (!mainCategory) return undefined;
  
  return mainCategory.subCategories.find(subCategory => subCategory.id === subCategoryId);
};

// Helper function to get all subcategories for a main category
export const getSubcategoriesForMainCategory = (categoryId: string): SubCategory[] => {
  const mainCategory = getMainCategoryById(categoryId);
  if (!mainCategory) return [];
  
  return mainCategory.subCategories;
};

// Helper function to search subcategories across all main categories
export const searchSubcategories = (query: string): { mainCategory: MainCategory, subCategory: SubCategory }[] => {
  if (!query || query.trim() === '') return [];
  
  const lowercaseQuery = query.toLowerCase().trim();
  const results: { mainCategory: MainCategory, subCategory: SubCategory }[] = [];
  
  mainCategories.forEach(mainCategory => {
    mainCategory.subCategories.forEach(subCategory => {
      if (subCategory.name.toLowerCase().includes(lowercaseQuery)) {
        results.push({ mainCategory, subCategory });
      }
    });
  });
  
  return results;
};

// Helper function to get all subcategories from all main categories
export const getAllSubcategories = (): SubCategory[] => {
  const allSubcategories: SubCategory[] = [];
  
  mainCategories.forEach(mainCategory => {
    mainCategory.subCategories.forEach(subCategory => {
      allSubcategories.push({
        ...subCategory,
        id: `${mainCategory.id}:${subCategory.id}`
      });
    });
  });
  
  return allSubcategories;
};
