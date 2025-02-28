
export interface Category {
  id: string;
  name: string;
  iconUrl: string;
  count: number;
}

export interface Professional {
  id: string;
  name: string;
  profession: string;
  categoryId: string;
  rating: number;
  reviews: number;
  distance: number;
  imageUrl: string;
  phone: string;
  description: string;
  specialties: string[];
  location: string;
}

// Mock Categories
export const categories: Category[] = [
  {
    id: "plumbing",
    name: "Plumbing",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1138/1138038.png",
    count: 24
  },
  {
    id: "electrical",
    name: "Electrical",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1983/1983275.png",
    count: 18
  },
  {
    id: "teaching",
    name: "Tutoring",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3976/3976631.png",
    count: 36
  },
  {
    id: "cooking",
    name: "Cooking",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1830/1830839.png",
    count: 15
  },
  {
    id: "carpentry",
    name: "Carpentry",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1995/1995450.png",
    count: 12
  },
  {
    id: "cleaning",
    name: "Cleaning",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2800/2800372.png",
    count: 21
  },
  {
    id: "gardening",
    name: "Gardening",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2442/2442850.png",
    count: 9
  },
  {
    id: "painting",
    name: "Painting",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1656/1656299.png",
    count: 14
  }
];

// Mock Professionals
export const professionals: Professional[] = [
  {
    id: "1",
    name: "John Smith",
    profession: "Plumber",
    categoryId: "plumbing",
    rating: 4.8,
    reviews: 124,
    distance: 2.5,
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    phone: "+1234567890",
    description: "Professional plumber with over 15 years of experience. Specializes in residential and commercial plumbing services including repairs, installations, and maintenance.",
    specialties: ["Pipe Repairs", "Fixture Installation", "Drain Cleaning", "Water Heaters"],
    location: "Downtown"
  },
  {
    id: "2",
    name: "Emily Johnson",
    profession: "Electrician",
    categoryId: "electrical",
    rating: 4.9,
    reviews: 87,
    distance: 3.7,
    imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    phone: "+1234567891",
    description: "Certified electrician with expertise in residential wiring, lighting installations, and electrical troubleshooting. Licensed and insured with a focus on safety and quality workmanship.",
    specialties: ["Wiring", "Lighting", "Panel Upgrades", "Safety Inspections"],
    location: "Westside"
  },
  {
    id: "3",
    name: "Michael Davis",
    profession: "Math Tutor",
    categoryId: "teaching",
    rating: 4.7,
    reviews: 56,
    distance: 1.2,
    imageUrl: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1776&q=80",
    phone: "+1234567892",
    description: "Experienced mathematics tutor with a Master's degree in Mathematics. Offers personalized tutoring for students from elementary to college level. Specializes in algebra, calculus, and statistics.",
    specialties: ["Algebra", "Calculus", "Statistics", "SAT Prep"],
    location: "University District"
  },
  {
    id: "4",
    name: "Sarah Wilson",
    profession: "Chef",
    categoryId: "cooking",
    rating: 4.9,
    reviews: 102,
    distance: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80",
    phone: "+1234567893",
    description: "Professional chef with experience in fine dining restaurants. Offers private cooking lessons, meal preparation services, and catering for small events. Specializes in Italian and Mediterranean cuisine.",
    specialties: ["Italian Cuisine", "Mediterranean Dishes", "Pastry", "Catering"],
    location: "Northside"
  },
  {
    id: "5",
    name: "Robert Thompson",
    profession: "Carpenter",
    categoryId: "carpentry",
    rating: 4.6,
    reviews: 73,
    distance: 5.2,
    imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    phone: "+1234567894",
    description: "Skilled carpenter specializing in custom furniture, cabinets, and woodworking. Creates high-quality, handcrafted pieces tailored to client specifications with attention to detail and craftsmanship.",
    specialties: ["Custom Furniture", "Cabinets", "Woodworking", "Repairs"],
    location: "Eastside"
  },
  {
    id: "6",
    name: "Jennifer Lee",
    profession: "House Cleaner",
    categoryId: "cleaning",
    rating: 4.8,
    reviews: 91,
    distance: 2.1,
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1061&q=80",
    phone: "+1234567895",
    description: "Detail-oriented house cleaner offering regular and deep cleaning services for homes and apartments. Uses eco-friendly cleaning products and provides thorough, efficient service.",
    specialties: ["Regular Cleaning", "Deep Cleaning", "Move-in/Move-out", "Eco-Friendly"],
    location: "Central District"
  },
  {
    id: "7",
    name: "David Garcia",
    profession: "Gardener",
    categoryId: "gardening",
    rating: 4.7,
    reviews: 68,
    distance: 3.9,
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    phone: "+1234567896",
    description: "Professional gardener with expertise in landscape design, plant care, and garden maintenance. Creates beautiful outdoor spaces and provides ongoing maintenance services for residential and commercial properties.",
    specialties: ["Landscape Design", "Plant Care", "Garden Maintenance", "Irrigation"],
    location: "Southside"
  },
  {
    id: "8",
    name: "Jessica Brown",
    profession: "Painter",
    categoryId: "painting",
    rating: 4.9,
    reviews: 82,
    distance: 6.3,
    imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    phone: "+1234567897",
    description: "Experienced painter offering interior and exterior painting services for residential and commercial properties. Provides color consultation, surface preparation, and high-quality paint application.",
    specialties: ["Interior Painting", "Exterior Painting", "Color Consultation", "Wall Repair"],
    location: "West Valley"
  }
];

export const featuredCategories = categories.slice(0, 4);
export const popularProfessionals = professionals.filter(pro => pro.rating >= 4.8);

// Helper function to filter professionals by category
export const getProfessionalsByCategory = (categoryId: string) => {
  return professionals.filter(pro => pro.categoryId === categoryId);
};

// Helper function to get a professional by ID
export const getProfessionalById = (id: string) => {
  return professionals.find(pro => pro.id === id);
};

// Helper function to search professionals
export const searchProfessionals = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return professionals.filter(
    pro => 
      pro.name.toLowerCase().includes(lowercaseQuery) || 
      pro.profession.toLowerCase().includes(lowercaseQuery) ||
      pro.description.toLowerCase().includes(lowercaseQuery)
  );
};
