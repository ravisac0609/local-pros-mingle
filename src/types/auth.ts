
export type UserRole = 'user' | 'professional';

export interface EarningRecord {
  userId: string;
  userName: string;
  amount: number;
  date: string;
  jobDescription: string;
}

export interface UserProfile {
  id: string;
  phone: string;
  password: string;
  role: UserRole;
  name: string;
  profilePic?: string;
  whatsappNumber?: string;
  address?: string;
  requirements?: string[];
  showPhoneNumber: boolean;
  showRequirements: boolean;
  lastContacted?: string[]; // Professional IDs
  lastVisited?: string[]; // Professional IDs
  rated?: string[]; // Professional IDs
  blockedUsers?: string[]; // IDs of blocked users/professionals
}

export interface ProfessionalProfile extends UserProfile {
  profession: string;
  categoryId: string;
  shopName?: string;
  location?: string;
  bio?: string;
  gallery?: string[];
  rating?: number;
  reviews?: number;
  missedCalls?: string[]; // User IDs
  contactedUsers?: string[]; // User IDs
  specialties?: string[];
  homeVisit?: boolean;
  visitCharge?: number;
  fullTimeJob?: boolean;
  expectedSalary?: number;
  experience?: number;
  interactionCount?: number;
  totalEarnings?: number;
  clientList?: { userId: string; userName: string; date: string }[];
  earningsHistory?: EarningRecord[];
}
