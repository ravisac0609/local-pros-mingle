
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import { toast } from 'sonner';
import { 
  User, Phone, MapPin, MessageSquare, Edit, LogOut, 
  UserCog, Star, History, Eye, EyeOff, Briefcase, Key, Info, HelpCircle
} from 'lucide-react';
import { getProfessionalById } from '@/data/mockData';
import { ProfessionalProfile } from '@/types/auth';

const UserProfile = () => {
  const { currentUser, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [lastVisitedPros, setLastVisitedPros] = useState<ProfessionalProfile[]>([]);
  const [lastContactedPros, setLastContactedPros] = useState<ProfessionalProfile[]>([]);
  const [ratedPros, setRatedPros] = useState<ProfessionalProfile[]>([]);
  const [showForgotOptions, setShowForgotOptions] = useState(false);

  useEffect(() => {
    // Redirect if not logged in or not a user
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    if (currentUser.role === 'professional') {
      navigate('/professional-profile');
      return;
    }
    
    // Load last visited professionals
    if (currentUser.lastVisited?.length) {
      const visited = currentUser.lastVisited
        .map(id => {
          const professional = getProfessionalById(id);
          if (!professional) return null;
          // Convert Professional to ProfessionalProfile by adding required properties
          return {
            ...professional,
            role: 'professional',
            password: '',
            showPhoneNumber: true,
            showRequirements: true,
            profilePic: professional.profilePic || professional.imageUrl
          } as ProfessionalProfile;
        })
        .filter(Boolean) as ProfessionalProfile[];
      setLastVisitedPros(visited);
    }
    
    // Load last contacted professionals
    if (currentUser.lastContacted?.length) {
      const contacted = currentUser.lastContacted
        .map(id => {
          const professional = getProfessionalById(id);
          if (!professional) return null;
          // Convert Professional to ProfessionalProfile
          return {
            ...professional,
            role: 'professional',
            password: '',
            showPhoneNumber: true,
            showRequirements: true,
            profilePic: professional.profilePic || professional.imageUrl
          } as ProfessionalProfile;
        })
        .filter(Boolean) as ProfessionalProfile[];
      setLastContactedPros(contacted);
    }
    
    // Load rated professionals
    if (currentUser.rated?.length) {
      const rated = currentUser.rated
        .map(id => {
          const professional = getProfessionalById(id);
          if (!professional) return null;
          // Convert Professional to ProfessionalProfile
          return {
            ...professional,
            role: 'professional',
            password: '',
            showPhoneNumber: true,
            showRequirements: true,
            profilePic: professional.profilePic || professional.imageUrl
          } as ProfessionalProfile;
        })
        .filter(Boolean) as ProfessionalProfile[];
      setRatedPros(rated);
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  const handleSwitchToProfessional = () => {
    switchRole();
    toast.success('Switched to professional account');
    navigate('/professional-profile');
  };

  const handleForgotUserId = () => {
    toast.info('Please contact support to recover your user ID');
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
    toast('Reset password feature will be implemented soon', {
      description: 'For now, please contact support for assistance'
    });
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto pt-28 pb-20">
        <div className="max-w-3xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                {currentUser.profilePic ? (
                  <img 
                    src={currentUser.profilePic} 
                    alt={currentUser.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <User className="w-12 h-12 text-primary" />
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <h1 className="text-2xl font-semibold">{currentUser.name}</h1>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <span>{currentUser.phone}</span>
                    <span className="ml-1 text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                      {currentUser.showPhoneNumber ? 'Visible' : 'Hidden'}
                    </span>
                  </div>
                  
                  {currentUser.address && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{currentUser.address}</span>
                    </div>
                  )}
                </div>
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
                  onClick={handleSwitchToProfessional}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-[#8B5CF6] text-white text-sm hover:bg-[#7c4ef1] transition-colors"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Switch to Professional</span>
                </button>
                
                <button
                  onClick={() => setShowForgotOptions(!showForgotOptions)}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-[#0EA5E9] text-white text-sm hover:bg-[#0c93d2] transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Help Options</span>
                </button>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-red-500 text-white text-sm hover:bg-red-600 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
            
            {/* Help Options Dropdown */}
            {showForgotOptions && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-medium mb-3">Help Options</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleForgotUserId}
                    className="flex items-center gap-2 px-4 py-3 bg-white rounded-md shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <Info className="w-5 h-5 text-[#F97316]" />
                    <span>Forgot User ID</span>
                  </button>
                  
                  <button
                    onClick={handleForgotPassword}
                    className="flex items-center gap-2 px-4 py-3 bg-white rounded-md shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <Key className="w-5 h-5 text-[#F97316]" />
                    <span>Forgot Password</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Requirements Section */}
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium">Your Requirements</h2>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <span>Status:</span>
                {currentUser.showRequirements ? (
                  <div className="flex items-center gap-1 text-green-600">
                    <Eye className="w-4 h-4" />
                    <span>Visible to Professionals</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-gray-500">
                    <EyeOff className="w-4 h-4" />
                    <span>Hidden</span>
                  </div>
                )}
              </div>
            </div>
            
            {currentUser.requirements && currentUser.requirements.length > 0 ? (
              <ul className="space-y-2 pl-6 list-disc">
                {currentUser.requirements.map((req, index) => (
                  <li key={index} className="text-gray-700">{req}</li>
                ))}
              </ul>
            ) : (
              <div className="py-8 text-center text-gray-500">
                <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p>No requirements added yet</p>
                <Link 
                  to="/edit-profile" 
                  className="text-[#8B5CF6] hover:underline mt-2 inline-block"
                >
                  Add your requirements
                </Link>
              </div>
            )}
          </div>
          
          {/* Activities Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Last Visited */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <History className="w-5 h-5 text-[#8B5CF6]" />
                <h2 className="text-lg font-medium">Last Visited</h2>
              </div>
              
              {lastVisitedPros.length > 0 ? (
                <ul className="space-y-4">
                  {lastVisitedPros.slice(0, 3).map(pro => (
                    <li key={pro.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                        {pro.profilePic ? (
                          <img 
                            src={pro.profilePic} 
                            alt={pro.name} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/10">
                            <User className="w-5 h-5 text-primary" />
                          </div>
                        )}
                      </div>
                      <div>
                        <Link 
                          to={`/professional/${pro.id}`}
                          className="font-medium hover:text-[#8B5CF6]"
                        >
                          {pro.name}
                        </Link>
                        <p className="text-xs text-gray-500">{pro.profession}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No professionals visited yet</p>
              )}
            </div>
            
            {/* Last Contacted */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="w-5 h-5 text-[#F97316]" />
                <h2 className="text-lg font-medium">Last Contacted</h2>
              </div>
              
              {lastContactedPros.length > 0 ? (
                <ul className="space-y-4">
                  {lastContactedPros.slice(0, 3).map(pro => (
                    <li key={pro.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                        {pro.profilePic ? (
                          <img 
                            src={pro.profilePic} 
                            alt={pro.name} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/10">
                            <User className="w-5 h-5 text-primary" />
                          </div>
                        )}
                      </div>
                      <div>
                        <Link 
                          to={`/professional/${pro.id}`}
                          className="font-medium hover:text-[#F97316]"
                        >
                          {pro.name}
                        </Link>
                        <p className="text-xs text-gray-500">{pro.profession}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No professionals contacted yet</p>
              )}
            </div>
            
            {/* Rated Professionals */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-[#0EA5E9]" />
                <h2 className="text-lg font-medium">Rated Professionals</h2>
              </div>
              
              {ratedPros.length > 0 ? (
                <ul className="space-y-4">
                  {ratedPros.slice(0, 3).map(pro => (
                    <li key={pro.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                        {pro.profilePic ? (
                          <img 
                            src={pro.profilePic} 
                            alt={pro.name} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-primary/10">
                            <User className="w-5 h-5 text-primary" />
                          </div>
                        )}
                      </div>
                      <div>
                        <Link 
                          to={`/professional/${pro.id}`}
                          className="font-medium hover:text-[#0EA5E9]"
                        >
                          {pro.name}
                        </Link>
                        <p className="text-xs text-gray-500">{pro.profession}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No professionals rated yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
