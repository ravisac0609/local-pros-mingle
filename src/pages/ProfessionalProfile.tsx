
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import { toast } from 'sonner';
import { 
  User, Phone, MapPin, Mail, Edit, LogOut, 
  UserCog, Star, History, Store, Info, 
  Image, MessageSquare, Ban, UserCheck
} from 'lucide-react';
import { ProfessionalProfile as ProfessionalProfileType } from '@/types/auth';

const ProfessionalProfile = () => {
  const { currentUser, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect if not logged in or not a professional
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    if (currentUser.role === 'user') {
      navigate('/profile');
      return;
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  const handleSwitchToUser = () => {
    switchRole();
    toast.success('Switched to user account');
    navigate('/profile');
  };

  if (!currentUser || currentUser.role !== 'professional') {
    return null;
  }

  const professional = currentUser as ProfessionalProfileType;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto pt-28 pb-20">
        <div className="max-w-3xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                {professional.profilePic ? (
                  <img 
                    src={professional.profilePic} 
                    alt={professional.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <User className="w-12 h-12 text-primary" />
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <h1 className="text-2xl font-semibold">{professional.name}</h1>
                <p className="text-primary">{professional.profession || 'Add your profession'}</p>
                
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <span>{professional.phone}</span>
                  </div>
                  
                  {professional.shopName && (
                    <div className="flex items-center gap-1">
                      <Store className="w-4 h-4" />
                      <span>{professional.shopName}</span>
                    </div>
                  )}
                  
                  {professional.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{professional.location}</span>
                    </div>
                  )}
                </div>
                
                {professional.rating !== undefined && (
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">{professional.rating.toFixed(1)}</span>
                    <span className="text-gray-500 text-sm">
                      ({professional.reviews} reviews)
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex-shrink-0 flex flex-col gap-2">
                <Link 
                  to="/edit-profile" 
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-gray-100 text-sm hover:bg-gray-200 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </Link>
                
                <button
                  onClick={handleSwitchToUser}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-primary/10 text-primary text-sm hover:bg-primary/20 transition-colors"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Switch to User</span>
                </button>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-red-100 text-red-600 text-sm hover:bg-red-200 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* Bio and Gallery Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Bio */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-medium">About</h2>
              </div>
              
              {professional.bio ? (
                <p className="text-gray-700">{professional.bio}</p>
              ) : (
                <div className="py-4 text-center text-gray-500">
                  <p>No bio added yet</p>
                  <Link 
                    to="/edit-profile" 
                    className="text-primary hover:underline mt-1 inline-block"
                  >
                    Add your bio
                  </Link>
                </div>
              )}
              
              {professional.specialties && professional.specialties.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium mb-2">Specialties:</h3>
                  <div className="flex flex-wrap gap-2">
                    {professional.specialties.map((specialty, index) => (
                      <span 
                        key={index} 
                        className="px-3 py-1 bg-primary/10 rounded-full text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Gallery */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <Image className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-medium">Gallery</h2>
              </div>
              
              {professional.gallery && professional.gallery.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {professional.gallery.map((img, index) => (
                    <div 
                      key={index} 
                      className="aspect-square rounded-md overflow-hidden bg-gray-100"
                    >
                      <img 
                        src={img} 
                        alt={`Gallery ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-4 text-center text-gray-500">
                  <p>No images added yet</p>
                  <Link 
                    to="/edit-profile" 
                    className="text-primary hover:underline mt-1 inline-block"
                  >
                    Add gallery images
                  </Link>
                </div>
              )}
            </div>
          </div>
          
          {/* Activities Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Missed Calls */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-medium">Missed Calls</h2>
              </div>
              
              {professional.missedCalls && professional.missedCalls.length > 0 ? (
                <p className="text-gray-700">{professional.missedCalls.length} missed calls</p>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No missed calls</p>
              )}
            </div>
            
            {/* Contacted Users */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-medium">Contacted Users</h2>
              </div>
              
              {professional.contactedUsers && professional.contactedUsers.length > 0 ? (
                <p className="text-gray-700">{professional.contactedUsers.length} users contacted</p>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No users contacted yet</p>
              )}
            </div>
            
            {/* Blocked Users */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <Ban className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-medium">Blocked Users</h2>
              </div>
              
              {professional.blockedUsers && professional.blockedUsers.length > 0 ? (
                <p className="text-gray-700">{professional.blockedUsers.length} users blocked</p>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No blocked users</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalProfile;
