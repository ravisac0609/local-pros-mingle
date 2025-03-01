import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, ProfessionalProfile, UserRole } from '@/types/auth';

interface AuthContextType {
  currentUser: UserProfile | ProfessionalProfile | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => Promise<boolean>;
  register: (userData: Partial<UserProfile>, role: UserRole) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile | ProfessionalProfile>) => void;
  switchRole: () => void;
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock database for users and professionals
const USERS_STORAGE_KEY = 'app_users';
const CURRENT_USER_KEY = 'current_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | ProfessionalProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const getUsers = (): (UserProfile | ProfessionalProfile)[] => {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  };

  const saveUsers = (users: (UserProfile | ProfessionalProfile)[]) => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  };

  const saveCurrentUser = (user: UserProfile | ProfessionalProfile | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
    setCurrentUser(user);
  };

  const login = async (phone: string, password: string): Promise<boolean> => {
    const users = getUsers();
    const user = users.find(u => u.phone === phone && u.password === password);
    
    if (user) {
      saveCurrentUser(user);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const register = async (userData: Partial<UserProfile>, role: UserRole): Promise<boolean> => {
    const users = getUsers();
    
    // Check if user with same phone already exists
    if (users.some(u => u.phone === userData.phone)) {
      return false;
    }

    const newUser: UserProfile = {
      id: Date.now().toString(),
      phone: userData.phone || '',
      password: userData.password || '',
      role: role,
      name: userData.name || '',
      showPhoneNumber: false,
      showRequirements: false,
      requirements: [],
      blockedUsers: [],
    };

    // Create professional if role is professional
    const userToSave = role === 'professional' 
      ? { 
          ...newUser, 
          profession: '',
          categoryId: '',
          gallery: [],
          rating: 0,
          reviews: 0,
          missedCalls: [],
          contactedUsers: [],
          specialties: []
        } as ProfessionalProfile
      : newUser;

    saveUsers([...users, userToSave]);
    saveCurrentUser(userToSave);
    setIsAuthenticated(true);
    
    return true;
  };

  const logout = () => {
    saveCurrentUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (data: Partial<UserProfile | ProfessionalProfile>) => {
    if (!currentUser) return;
    
    const updatedUser = { ...currentUser, ...data };
    
    // Update in users array
    const users = getUsers();
    const updatedUsers = users.map(user => 
      user.id === currentUser.id ? updatedUser : user
    );
    
    saveUsers(updatedUsers);
    saveCurrentUser(updatedUser);
  };

  const switchRole = () => {
    if (!currentUser) return;
    
    const newRole: UserRole = currentUser.role === 'user' ? 'professional' : 'user';
    
    if (newRole === 'professional' && currentUser.role === 'user') {
      // Convert to professional
      const professionalProfile: ProfessionalProfile = {
        ...currentUser,
        role: 'professional',
        profession: '',
        categoryId: '',
        gallery: [],
        rating: 0,
        reviews: 0,
        missedCalls: [],
        contactedUsers: [],
        specialties: []
      };
      
      updateProfile(professionalProfile);
    } else {
      // Convert to user (keeping the common fields)
      updateProfile({ role: 'user' });
    }
  };

  const blockUser = (userId: string) => {
    if (!currentUser) return;
    
    const blockedUsers = [...(currentUser.blockedUsers || [])];
    if (!blockedUsers.includes(userId)) {
      blockedUsers.push(userId);
    }
    
    updateProfile({ blockedUsers });
  };

  const unblockUser = (userId: string) => {
    if (!currentUser || !currentUser.blockedUsers) return;
    
    const blockedUsers = currentUser.blockedUsers.filter(id => id !== userId);
    updateProfile({ blockedUsers });
  };

  const value = {
    currentUser,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    switchRole,
    blockUser,
    unblockUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
