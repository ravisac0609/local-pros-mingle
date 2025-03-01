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
  profilePic?: string;
  gallery?: string[];
  address?: string;
  password?: string;
  role?: string;
  showPhoneNumber?: boolean;
  showRequirements?: boolean;
  homeVisit?: boolean;
  visitCharge?: number;
  fullTimeJob?: boolean;
  expectedSalary?: number;
  experience?: number;
  earningsHistory?: EarningRecord[];
  totalEarnings?: number;
  interactionCount?: number;
  clientList?: { userId: string; userName: string; date: string }[];
}

export interface EarningRecord {
  userId: string;
  userName: string;
  amount: number;
  date: string;
  jobDescription: string;
}

export const categoryGroups = [
  {
    id: "home-domestic",
    name: "Home & Domestic Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1670/1670080.png",
  },
  {
    id: "repair-maintenance",
    name: "Repair & Maintenance",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1995/1995450.png",
  },
  {
    id: "digital-social",
    name: "Digital & Social Media",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/6347/6347620.png",
  },
  {
    id: "retail",
    name: "Retail & Shop Owners",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2442/2442339.png",
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1830/1830839.png",
  },
  {
    id: "entertainment",
    name: "Entertainment & Media",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3163/3163478.png",
  },
  {
    id: "healthcare",
    name: "Healthcare & Wellness",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3977/3977607.png",
  },
  {
    id: "legal-financial",
    name: "Legal & Financial",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2942/2942499.png",
  },
  {
    id: "beauty",
    name: "Beauty & Grooming",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2977/2977175.png",
  },
  {
    id: "events",
    name: "Event & Entertainment",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3163/3163478.png",
  },
  {
    id: "agriculture",
    name: "Agriculture & Farming",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2530/2530888.png",
  },
  {
    id: "construction",
    name: "Construction & Renovation",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1669/1669341.png",
  },
  {
    id: "technology",
    name: "Technology & Digital Services",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655566.png",
  },
  {
    id: "graphic-design",
    name: "Graphic Design & Digital Arts",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1211/1211547.png",
  }
];

export const categories: Category[] = [
  {
    id: "cook-chef",
    name: "Cook/Chef",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1830/1830839.png",
    count: 24
  },
  {
    id: "maid-housekeeping",
    name: "Maid/Housekeeping",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2800/2800372.png",
    count: 36
  },
  {
    id: "babysitter-nanny",
    name: "Babysitter/Nanny",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3976/3976631.png",
    count: 19
  },
  {
    id: "carpenter",
    name: "Carpenter",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1995/1995450.png",
    count: 12
  },
  {
    id: "plumbing",
    name: "Plumber",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1138/1138038.png",
    count: 24
  },
  {
    id: "electrical",
    name: "Electrician",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1983/1983275.png",
    count: 18
  },
  {
    id: "painting",
    name: "Painter",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1656/1656299.png",
    count: 14
  },
  {
    id: "pest-control",
    name: "Pest Control",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2801/2801655.png",
    count: 8
  },
  {
    id: "gardening",
    name: "Gardener/Mali",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2442/2442850.png",
    count: 9
  },
  {
    id: "plant-nursery",
    name: "Plant Seller/Nursery",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/628/628324.png",
    count: 7
  },
  {
    id: "home-cleaning",
    name: "Home Cleaning",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2800/2800373.png",
    count: 21
  },
  {
    id: "security-guard",
    name: "Security Guard",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3461/3461377.png",
    count: 13
  },
  {
    id: "driver",
    name: "Driver/Chauffeur",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3097/3097910.png",
    count: 16
  },
  
  {
    id: "electrical-repair",
    name: "Electrical Repair",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2618/2618478.png",
    count: 14
  },
  {
    id: "electronic-repair",
    name: "Electronic Repair",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3659/3659899.png",
    count: 11
  },
  {
    id: "ac-repair",
    name: "AC Repair & Service",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2457/2457282.png",
    count: 9
  },
  {
    id: "washing-machine-repair",
    name: "Washing Machine Repair",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2975/2975444.png",
    count: 8
  },
  {
    id: "mobile-repair",
    name: "Mobile Repair",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3659/3659899.png",
    count: 17
  },
  {
    id: "computer-repair",
    name: "Computer & Laptop Repair",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3067/3067260.png",
    count: 13
  },
  {
    id: "bike-repair",
    name: "Bike Repair",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972231.png",
    count: 15
  },
  {
    id: "car-mechanic",
    name: "Car Mechanic",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2942/2942431.png",
    count: 19
  },
  
  {
    id: "social-influencer",
    name: "Social Media Influencer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3026/3026313.png",
    count: 28
  },
  {
    id: "content-creator",
    name: "Content Creator",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972528.png",
    count: 32
  },
  {
    id: "digital-marketer",
    name: "Digital Marketer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972497.png",
    count: 21
  },
  
  {
    id: "grocery-store",
    name: "Grocery Store Owner",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3724/3724720.png",
    count: 16
  },
  {
    id: "bakery-owner",
    name: "Bakery Owner",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2965/2965567.png",
    count: 9
  },
  {
    id: "clothing-store",
    name: "Clothing Store Owner",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972445.png",
    count: 14
  },
  {
    id: "electronics-store",
    name: "Electronics Shop Owner",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/5613/5613562.png",
    count: 12
  },
  {
    id: "pharmacy-owner",
    name: "Pharmacy Owner",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",
    count: 8
  },
  
  {
    id: "doctor",
    name: "Doctor",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3974/3974770.png",
    count: 22
  },
  {
    id: "dentist",
    name: "Dentist",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2966/2966482.png",
    count: 11
  },
  {
    id: "physiotherapist",
    name: "Physiotherapist",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2966/2966581.png",
    count: 7
  },
  {
    id: "nutritionist",
    name: "Nutritionist",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2965/2965592.png",
    count: 9
  },
  {
    id: "fitness-trainer",
    name: "Personal Trainer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2964/2964514.png",
    count: 12
  },
  
  {
    id: "lawyer",
    name: "Lawyer/Advocate",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2942/2942499.png",
    count: 16
  },
  {
    id: "accountant",
    name: "Chartered Accountant",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2942/2942493.png",
    count: 14
  },
  {
    id: "real-estate",
    name: "Real Estate Agent",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1346/1346332.png",
    count: 18
  },
  
  {
    id: "hairstylist",
    name: "Hair Stylist/Barber",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2977/2977175.png",
    count: 19
  },
  {
    id: "beautician",
    name: "Beautician",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2970/2970874.png",
    count: 23
  },
  {
    id: "makeup-artist",
    name: "Makeup Artist",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2970/2970879.png",
    count: 17
  },
  
  {
    id: "photographer",
    name: "Photographer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3063/3063050.png",
    count: 21
  },
  {
    id: "videographer",
    name: "Videographer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/9463/9463502.png",
    count: 15
  },
  {
    id: "event-planner",
    name: "Event Planner",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972350.png",
    count: 11
  },
  
  {
    id: "teaching",
    name: "Tutor/Teacher",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3976/3976631.png",
    count: 36
  },
  {
    id: "software-developer",
    name: "Software Developer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2721/2721304.png",
    count: 25
  },
  {
    id: "web-developer",
    name: "Web Developer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3655/3655566.png",
    count: 28
  },
  {
    id: "graphic-designer",
    name: "Graphic Designer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1211/1211547.png",
    count: 22
  },
  {
    id: "interior-designer",
    name: "Interior Designer",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1669/1669341.png",
    count: 13
  }
];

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
    location: "Downtown",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "123 Main St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false,
    homeVisit: true,
    visitCharge: 500,
    fullTimeJob: true,
    expectedSalary: 45000,
    experience: 15,
    interactionCount: 156,
    totalEarnings: 28500,
    clientList: [
      { userId: "user1", userName: "Alice Johnson", date: "2023-06-15" },
      { userId: "user2", userName: "Bob Miller", date: "2023-07-22" },
      { userId: "user3", userName: "Carol Wilson", date: "2023-08-10" }
    ],
    earningsHistory: [
      { userId: "user1", userName: "Alice Johnson", amount: 12000, date: "2023-06-15", jobDescription: "Bathroom renovation" },
      { userId: "user2", userName: "Bob Miller", amount: 8500, date: "2023-07-22", jobDescription: "Kitchen sink installation" },
      { userId: "user3", userName: "Carol Wilson", amount: 8000, date: "2023-08-10", jobDescription: "Pipe leak repair" }
    ]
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
    location: "Westside",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "456 Elm St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: false,
    showRequirements: true,
    homeVisit: true,
    visitCharge: 700,
    experience: 8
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
    location: "University District",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "789 Oak St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  },
  {
    id: "4",
    name: "Sarah Wilson",
    profession: "Chef",
    categoryId: "cook-chef",
    rating: 4.9,
    reviews: 102,
    distance: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80",
    phone: "+1234567893",
    description: "Professional chef with experience in fine dining restaurants. Offers private cooking lessons, meal preparation services, and catering for small events. Specializes in Italian and Mediterranean cuisine.",
    specialties: ["Italian Cuisine", "Mediterranean Dishes", "Pastry", "Catering"],
    location: "Northside",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "101 Pine St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  },
  {
    id: "5",
    name: "Robert Thompson",
    profession: "Carpenter",
    categoryId: "carpenter",
    rating: 4.6,
    reviews: 73,
    distance: 5.2,
    imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    phone: "+1234567894",
    description: "Skilled carpenter specializing in custom furniture, cabinets, and woodworking. Creates high-quality, handcrafted pieces tailored to client specifications with attention to detail and craftsmanship.",
    specialties: ["Custom Furniture", "Cabinets", "Woodworking", "Repairs"],
    location: "Eastside",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "123 Maple St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  },
  {
    id: "6",
    name: "Jennifer Lee",
    profession: "House Cleaner",
    categoryId: "home-cleaning",
    rating: 4.8,
    reviews: 91,
    distance: 2.1,
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1061&q=80",
    phone: "+1234567895",
    description: "Detail-oriented house cleaner offering regular and deep cleaning services for homes and apartments. Uses eco-friendly cleaning products and provides thorough, efficient service.",
    specialties: ["Regular Cleaning", "Deep Cleaning", "Move-in/Move-out", "Eco-Friendly"],
    location: "Central District",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "456 Oak St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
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
    location: "Southside",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "789 Pine St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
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
    location: "West Valley",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "101 Maple St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  },
  {
    id: "9",
    name: "James Wilson",
    profession: "Mobile Repair Technician",
    categoryId: "mobile-repair",
    rating: 4.8,
    reviews: 112,
    distance: 1.8,
    imageUrl: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    phone: "+1234567898",
    description: "Experienced mobile repair technician specializing in screen replacements, battery replacements, and software issues for all major smartphone brands.",
    specialties: ["Screen Repair", "Battery Replacement", "Software Issues", "Water Damage"],
    location: "Tech District",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "123 Oak St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  },
  {
    id: "10",
    name: "Sophia Martinez",
    profession: "Makeup Artist",
    categoryId: "makeup-artist",
    rating: 4.9,
    reviews: 145,
    distance: 3.2,
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    phone: "+1234567899",
    description: "Professional makeup artist with 8 years of experience in bridal, editorial, and special occasion makeup. Uses high-quality products and tailors looks to individual client preferences.",
    specialties: ["Bridal Makeup", "Special Occasion", "Editorial", "Natural Looks"],
    location: "Fashion District",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "456 Elm St, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  },
  {
    id: "11",
    name: "Daniel Taylor",
    profession: "Software Developer",
    categoryId: "software-developer",
    rating: 4.7,
    reviews: 64,
    distance: 2.9,
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    phone: "+1234567900",
    description: "Full-stack software developer with expertise in web and mobile application development. Proficient in multiple programming languages and frameworks with a focus on creating user-friendly, efficient applications.",
    specialties: ["Web Development", "Mobile Apps", "Database Design", "API Integration"],
    location: "Tech Hub",
    profilePic: "https://example.com/profilepic.jpg",
    gallery: ["https://example.com/gallery1.jpg", "https://example.com/gallery2.jpg"],
    address: "789 Tech Blvd, Anytown, USA",
    password: "securepassword123",
    role: "Professional",
    showPhoneNumber: true,
    showRequirements: false
  }
];

export const getProfessionalById = (id: string): Professional | undefined => {
  return professionals.find(professional => professional.id === id);
};

export const searchProfessionals = (query: string): Professional[] => {
  query = query.toLowerCase();
  return professionals.filter(professional => 
    professional.name.toLowerCase().includes(query) || 
    professional.profession.toLowerCase().includes(query) ||
    professional.location?.toLowerCase().includes(query) ||
    professional.specialties?.some(specialty => specialty.toLowerCase().includes(query))
  );
};

export const getProfessionalsByCategory = (categoryId: string): Professional[] => {
  return professionals.filter(professional => professional.categoryId === categoryId);
};
