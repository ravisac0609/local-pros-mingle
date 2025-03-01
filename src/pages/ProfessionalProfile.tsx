
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import { toast } from 'sonner';
import { 
  User, Phone, MapPin, Mail, Edit, LogOut, 
  UserCog, Star, History, Store, Info, 
  Image, MessageSquare, Ban, UserCheck, Share2,
  Facebook, Twitter, Linkedin, Send, Upload,
  DollarSign, Users, Award, Home, Briefcase
} from 'lucide-react';
import { ProfessionalProfile as ProfessionalProfileType, EarningRecord } from '@/types/auth';

const ProfessionalProfile = () => {
  const { currentUser, logout, switchRole, updateProfile } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  
  const [activeTab, setActiveTab] = useState('about');
  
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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${currentUser?.name} - Professional Profile`,
        text: `Check out ${currentUser?.name}'s professional profile on LocalPros!`,
        url: window.location.href
      })
      .then(() => toast.success('Profile shared successfully'))
      .catch((error) => toast.error('Error sharing: ' + error));
    } else {
      // Fallback for browsers that don't support navigator.share
      navigator.clipboard.writeText(window.location.href)
        .then(() => toast.success('Profile link copied to clipboard'))
        .catch(() => toast.error('Failed to copy link'));
    }
  };

  const handleProfilePicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // In a real app, you would upload this to a storage service
    // For this mock, we'll create a data URL
    const reader = new FileReader();
    reader.onload = () => {
      // Update profile with new profile pic
      updateProfile({ profilePic: reader.result as string });
      toast.success('Profile picture updated successfully');
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // In a real app, you would upload these to a storage service
    // For this mock, we'll create data URLs for the first 4 images
    const fileArray = Array.from(files).slice(0, 4);
    const promises = fileArray.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(results => {
      // Update gallery with new images
      const professional = currentUser as ProfessionalProfileType;
      const gallery = [...(professional.gallery || []), ...results];
      updateProfile({ gallery });
      toast.success(`${results.length} images added to gallery`);
    });
  };

  if (!currentUser || currentUser.role !== 'professional') {
    return null;
  }

  const professional = currentUser as ProfessionalProfileType;

  // Mock data for interactions, clients, and earnings if not available
  const interactionCount = professional.interactionCount || 0;
  const totalEarnings = professional.totalEarnings || 0;
  const clientList = professional.clientList || [];
  const earningsHistory = professional.earningsHistory || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto pt-28 pb-20">
        <div className="max-w-3xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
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
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 bg-yellow-400 text-black rounded-full p-1 shadow-md hover:bg-yellow-500"
                >
                  <Upload size={14} />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleProfilePicUpload}
                  accept="image/*"
                  className="hidden"
                />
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
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-yellow-200 text-black text-sm hover:bg-yellow-300 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </Link>
                
                <button
                  onClick={handleSwitchToUser}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-yellow-100 text-black text-sm hover:bg-yellow-200 transition-colors"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Switch to User</span>
                </button>
                
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1 px-4 py-2 rounded-md bg-blue-100 text-blue-600 text-sm hover:bg-blue-200 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Profile</span>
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
          
          {/* Tab Navigation */}
          <div className="flex border-b mb-6">
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'about' ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'stats' ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
            >
              Performance
            </button>
            <button
              onClick={() => setActiveTab('earnings')}
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'earnings' ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
            >
              Earnings
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'gallery' ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}
            >
              Gallery
            </button>
          </div>
          
          {activeTab === 'about' && (
            <>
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
                
                {/* Service Information */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-medium">Services</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {professional.homeVisit && (
                      <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                        <Home className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <h3 className="font-medium text-green-700">Home Visits Available</h3>
                          <p className="text-sm text-green-600">Charge: ₹{professional.visitCharge}/visit</p>
                        </div>
                      </div>
                    )}
                    
                    {professional.fullTimeJob && (
                      <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                        <Briefcase className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <h3 className="font-medium text-blue-700">Available for Full-Time Employment</h3>
                          <p className="text-sm text-blue-600">Expected Salary: ₹{professional.expectedSalary}/month</p>
                          {professional.experience && (
                            <p className="text-sm text-blue-600">Experience: {professional.experience} years</p>
                          )}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
                      <Phone className="w-5 h-5 text-yellow-700 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-yellow-700">Contact Preferences</h3>
                        <p className="text-sm text-yellow-600">
                          Phone number is {professional.showPhoneNumber ? 'visible' : 'hidden'} to users
                        </p>
                        <Link 
                          to="/edit-profile" 
                          className="text-xs text-primary hover:underline mt-1 inline-block"
                        >
                          Change preferences
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Social Sharing Section */}
              <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Share2 className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-medium">Share Your Profile</h2>
                </div>
                
                <p className="text-sm text-gray-500 mb-4">
                  Share your professional profile with potential clients across different platforms.
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => {
                      window.open(`https://wa.me/?text=${encodeURIComponent(`Check out my professional profile: ${window.location.href}`)}`, '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                    </svg>
                    <span>WhatsApp</span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      window.open(`mailto:?subject=${encodeURIComponent(`My professional profile`)}&body=${encodeURIComponent(`Check out my professional profile: ${window.location.href}`)}`, '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(`Check out my professional profile`)}`, '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                  >
                    <Send className="w-4 h-4" />
                    <span>Telegram</span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook</span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out my professional profile`)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600"
                  >
                    <Twitter className="w-4 h-4" />
                    <span>Twitter</span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </button>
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
            </>
          )}
          
          {activeTab === 'stats' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-medium">User Interactions</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="text-sm font-medium text-blue-700 mb-1">Total Interactions</h3>
                  <p className="text-2xl font-semibold text-blue-900">{interactionCount}</p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="text-sm font-medium text-green-700 mb-1">Clients</h3>
                  <p className="text-2xl font-semibold text-green-900">{clientList.length}</p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h3 className="text-sm font-medium text-purple-700 mb-1">Response Rate</h3>
                  <p className="text-2xl font-semibold text-purple-900">94%</p>
                </div>
              </div>
              
              <h3 className="text-lg font-medium mb-4">Recent Clients</h3>
              
              {clientList.length > 0 ? (
                <div className="space-y-4">
                  {clientList.map((client, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-500" />
                      </div>
                      <div>
                        <h4 className="font-medium">{client.userName}</h4>
                        <p className="text-sm text-gray-500">Connected on {client.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No client data available</p>
              )}
            </div>
          )}
          
          {activeTab === 'earnings' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
              <div className="flex items-center gap-2 mb-6">
                <DollarSign className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-medium">Earnings Overview</h2>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg mb-6">
                <h3 className="text-sm font-medium text-green-700 mb-1">Total Earnings</h3>
                <p className="text-2xl font-semibold text-green-900">₹{totalEarnings.toLocaleString()}</p>
              </div>
              
              <h3 className="text-lg font-medium mb-4">Earnings History</h3>
              
              {earningsHistory.length > 0 ? (
                <div className="space-y-4">
                  {earningsHistory.map((earning: EarningRecord, index: number) => (
                    <div key={index} className="flex items-start justify-between p-3 border rounded-lg">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{earning.jobDescription}</h4>
                          <p className="text-sm text-gray-500">Client: {earning.userName}</p>
                          <p className="text-xs text-gray-400">{earning.date}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-green-600">₹{earning.amount.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">No earnings data available</p>
              )}
            </div>
          )}
          
          {activeTab === 'gallery' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Image className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-medium">Work Gallery</h2>
                </div>
                <button 
                  onClick={() => galleryInputRef.current?.click()}
                  className="px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 flex items-center gap-2"
                >
                  <Upload size={16} />
                  <span>Add Images</span>
                </button>
                <input
                  type="file"
                  ref={galleryInputRef}
                  onChange={handleGalleryUpload}
                  accept="image/*"
                  multiple
                  className="hidden"
                />
              </div>
              
              {professional.gallery && professional.gallery.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {professional.gallery.map((img, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative group">
                      <img 
                        src={img} 
                        alt={`Gallery ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          className="p-2 bg-red-500 text-white rounded-full"
                          onClick={() => {
                            const updatedGallery = [...professional.gallery!];
                            updatedGallery.splice(index, 1);
                            updateProfile({ gallery: updatedGallery });
                            toast.success('Image removed from gallery');
                          }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                            <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-gray-500 border-2 border-dashed rounded-lg">
                  <Image className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p>No images in your gallery yet</p>
                  <p className="text-sm mt-1">Upload images to showcase your work</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalProfile;
