
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { 
  Star, MapPin, Phone, Clock, ChevronLeft, User, 
  MessageSquare, Home, Briefcase, DollarSign, EyeOff,
  Share2, Facebook, Twitter, Linkedin, Send, Upload, Mail
} from 'lucide-react';
import Header from '@/components/Header';
import { getProfessionalById } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import Communication from '@/components/Communication';
import { ProfessionalProfile } from '@/types/auth';
import { toast } from 'sonner';

const ProfessionalDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const actionParam = searchParams.get('action');
  
  const { currentUser, updateProfile } = useAuth();
  const [professional, setProfessional] = useState(id ? getProfessionalById(id) : undefined);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState(actionParam === 'message' ? 'message' : 'about');
  const [showShareMenu, setShowShareMenu] = useState(false);
  
  // Simulate loading for smooth animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Handle non-existent professional
  useEffect(() => {
    if (id && !professional) {
      // Professional not found
      navigate('/professionals', { replace: true });
      return;
    }
    
    // Add this professional to user's last visited
    if (id && professional && currentUser && currentUser.role === 'user') {
      const lastVisited = currentUser.lastVisited || [];
      if (!lastVisited.includes(id)) {
        updateProfile({
          lastVisited: [id, ...lastVisited].slice(0, 10) // Keep last 10
        });
      }
    }
  }, [id, professional, currentUser, navigate, updateProfile]);
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${professional?.name} - ${professional?.profession}`,
        text: `Check out ${professional?.name}, a professional ${professional?.profession} on LocalPros!`,
        url: window.location.href
      })
      .then(() => toast.success('Profile shared successfully'))
      .catch((error) => toast.error('Error sharing: ' + error));
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };
  
  if (!professional) {
    return null;
  }

  // Use profilePic or fallback to imageUrl for the profile image
  const profileImage = professional.profilePic || professional.imageUrl;

  // Create a compatible ProfessionalProfile object
  const professionalProfile: ProfessionalProfile = {
    ...professional,
    role: 'professional',
    password: '',
    showPhoneNumber: professional.showPhoneNumber !== false, // Default to true if not specified
    showRequirements: true
  };

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-1 mb-6 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft size={16} />
          <span>Back</span>
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 animate-slide-up">
            <div className="sticky top-28">
              <div className="rounded-2xl overflow-hidden mb-4 border border-border">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={professional.name}
                    className={cn(
                      "w-full aspect-square object-cover lazy-image",
                      imageLoaded ? "loaded" : ""
                    )}
                    onLoad={() => setImageLoaded(true)}
                  />
                ) : (
                  <div className="w-full aspect-square flex items-center justify-center bg-primary/10">
                    <User className="w-20 h-20 text-primary" />
                  </div>
                )}
              </div>
              
              <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="font-medium text-xl mb-1">{professional.name}</h2>
                    <p className="text-primary">{professional.profession}</p>
                  </div>
                  <div className="relative">
                    <button 
                      onClick={handleShare}
                      className="p-2 bg-yellow-100 text-black rounded-full hover:bg-yellow-200"
                      aria-label="Share profile"
                    >
                      <Share2 size={18} />
                    </button>
                    
                    {showShareMenu && (
                      <div className="absolute right-0 top-10 w-48 bg-white shadow-lg rounded-lg p-2 z-20 border">
                        <button 
                          onClick={() => {
                            window.open(`https://wa.me/?text=${encodeURIComponent(`Check out ${professional.name}, a professional ${professional.profession}: ${window.location.href}`)}`, '_blank');
                            setShowShareMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100 rounded-md"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-green-500" viewBox="0 0 16 16">
                            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                          </svg>
                          <span className="text-sm">WhatsApp</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            window.open(`mailto:?subject=${encodeURIComponent(`${professional.name} - ${professional.profession}`)}&body=${encodeURIComponent(`Check out ${professional.name}, a professional ${professional.profession}: ${window.location.href}`)}`, '_blank');
                            setShowShareMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100 rounded-md"
                        >
                          <Mail className="w-4 h-4 text-blue-400" />
                          <span className="text-sm">Email</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(`Check out ${professional.name}, a professional ${professional.profession}`)}`, '_blank');
                            setShowShareMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100 rounded-md"
                        >
                          <Send className="w-4 h-4 text-blue-500" />
                          <span className="text-sm">Telegram</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
                            setShowShareMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100 rounded-md"
                        >
                          <Facebook className="w-4 h-4 text-blue-600" />
                          <span className="text-sm">Facebook</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out ${professional.name}, a professional ${professional.profession}`)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
                            setShowShareMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100 rounded-md"
                        >
                          <Twitter className="w-4 h-4 text-sky-500" />
                          <span className="text-sm">Twitter</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.href)
                              .then(() => {
                                toast.success('Profile link copied to clipboard');
                                setShowShareMenu(false);
                              })
                              .catch(() => toast.error('Failed to copy link'));
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100 rounded-md"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-gray-500" viewBox="0 0 16 16">
                            <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
                            <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
                          </svg>
                          <span className="text-sm">Copy Link</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-medium">{professional.rating}</span>
                  <span className="text-muted-foreground">({professional.reviews} reviews)</span>
                </div>
                
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <MapPin size={14} className="mr-2" />
                  <span>{professional.location || 'Location not specified'} · {professional.distance} km away</span>
                </div>
                
                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <Clock size={14} className="mr-2" />
                  <span>Usually responds within 1 hour</span>
                </div>
                
                {professional.homeVisit && (
                  <div className="flex items-center text-sm text-green-600 mb-3 bg-green-50 p-2 rounded-lg">
                    <Home size={14} className="mr-2" />
                    <span>Available for home visits - ₹{professional.visitCharge}/visit</span>
                  </div>
                )}
                
                {professional.fullTimeJob && (
                  <div className="flex items-center text-sm text-blue-600 mb-6 bg-blue-50 p-2 rounded-lg">
                    <Briefcase size={14} className="mr-2" />
                    <span>Open to full-time opportunities</span>
                  </div>
                )}
                
                {!professionalProfile.showPhoneNumber && (
                  <div className="flex items-center text-sm text-amber-600 mb-6 bg-amber-50 p-2 rounded-lg">
                    <EyeOff size={14} className="mr-2" />
                    <span>Prefers messages over calls at this time</span>
                  </div>
                )}
                
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setActiveTab('about')}
                    className={cn(
                      "flex-1 py-2 rounded-md text-sm font-medium",
                      activeTab === 'about' 
                        ? "bg-yellow-400 text-black" 
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    About
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('message')}
                    className={cn(
                      "flex-1 py-2 rounded-md text-sm font-medium",
                      activeTab === 'message' 
                        ? "bg-yellow-400 text-black" 
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    Message
                  </button>
                </div>
                
                {activeTab === 'message' ? (
                  currentUser && currentUser.role === 'user' ? (
                    <Communication professional={professionalProfile} />
                  ) : (
                    <div>
                      {!currentUser && (
                        <div className="p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm text-center mb-3">
                          Login as a user to contact this professional
                        </div>
                      )}
                      <button
                        onClick={() => navigate('/login')}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-yellow-400 font-medium text-black hover:bg-yellow-500"
                      >
                        <MessageSquare size={16} />
                        <span>Login to Message</span>
                      </button>
                    </div>
                  )
                ) : (
                  currentUser && currentUser.role === 'user' ? (
                    <Communication professional={professionalProfile} />
                  ) : (
                    <div>
                      {!currentUser && (
                        <div className="p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm text-center mb-3">
                          Login as a user to contact this professional
                        </div>
                      )}
                      <button
                        onClick={() => navigate('/login')}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-yellow-400 font-medium text-black hover:bg-yellow-500"
                      >
                        <Phone size={16} />
                        <span>Login to Contact</span>
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {activeTab === 'about' && (
              <>
                <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
                  <h3 className="font-medium text-lg mb-4">About</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {professional.description || 'No description provided.'}
                  </p>
                  
                  {professional.experience && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-700 mb-1">Experience</h4>
                      <p className="text-blue-600 text-sm">{professional.experience} years</p>
                    </div>
                  )}
                  
                  {professional.fullTimeJob && professional.expectedSalary && (
                    <div className="mt-4 p-3 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-700 mb-1">Employment Details</h4>
                      <div className="flex items-center gap-2 text-green-600 text-sm">
                        <Briefcase size={14} />
                        <span>Open to full-time opportunities</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600 text-sm mt-1">
                        <DollarSign size={14} />
                        <span>Expected salary: ₹{professional.expectedSalary}/month</span>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
                  <h3 className="font-medium text-lg mb-4">Specialties</h3>
                  {professional.specialties && professional.specialties.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {professional.specialties.map((specialty, index) => (
                        <span 
                          key={index} 
                          className="px-3 py-1.5 bg-primary/10 rounded-full text-sm"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No specialties listed.</p>
                  )}
                </div>
                
                {professional.gallery && professional.gallery.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
                    <h3 className="font-medium text-lg mb-4">Gallery</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {professional.gallery.map((image, index) => (
                        <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          <img 
                            src={image} 
                            alt={`${professional.name}'s work ${index + 1}`} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle">
                  <h3 className="font-medium text-lg mb-4">Location</h3>
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                    <p className="text-muted-foreground">Map view would be displayed here</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{professional.location || professional.address || 'Location not specified'}</p>
                </div>
              </>
            )}
            
            {activeTab === 'message' && (
              <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
                <h3 className="font-medium text-lg mb-4">Message {professional.name}</h3>
                {currentUser && currentUser.role === 'user' ? (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Send a message to {professional.name} about your requirements. 
                      You'll receive a notification when they respond.
                    </p>
                    <textarea 
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      rows={5}
                      placeholder={`Hi ${professional.name}, I'm interested in your services...`}
                    ></textarea>
                    <button className="w-full py-3 bg-yellow-400 text-black rounded-lg font-medium hover:bg-yellow-500">
                      Send Message
                    </button>
                  </div>
                ) : (
                  <div className="p-6 bg-yellow-50 text-yellow-700 rounded-lg text-center">
                    <p>Please login to send messages to professionals</p>
                    <button 
                      onClick={() => navigate('/login')}
                      className="mt-4 px-6 py-2 bg-yellow-400 text-black rounded-lg font-medium hover:bg-yellow-500"
                    >
                      Login to Message
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfessionalDetail;
