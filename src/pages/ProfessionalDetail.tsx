
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Phone, Clock, ChevronLeft, User } from 'lucide-react';
import Header from '@/components/Header';
import { getProfessionalById } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import Communication from '@/components/Communication';
import { ProfessionalProfile } from '@/types/auth';

const ProfessionalDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser, updateProfile } = useAuth();
  const [professional, setProfessional] = useState(id ? getProfessionalById(id) : undefined);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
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
  
  if (!professional) {
    return null;
  }

  // Use profilePic or fallback to imageUrl for the profile image
  const profileImage = professional.profilePic || professional.imageUrl;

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
                <h2 className="font-medium text-xl mb-1">{professional.name}</h2>
                <p className="text-muted-foreground mb-2">{professional.profession}</p>
                
                <div className="flex items-center gap-1 mb-4">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-medium">{professional.rating}</span>
                  <span className="text-muted-foreground">({professional.reviews} reviews)</span>
                </div>
                
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <MapPin size={14} className="mr-2" />
                  <span>{professional.location || 'Location not specified'} · {professional.distance} km away</span>
                </div>
                
                <div className="flex items-center text-sm text-muted-foreground mb-6">
                  <Clock size={14} className="mr-2" />
                  <span>Usually responds within 1 hour</span>
                </div>
                
                {currentUser && currentUser.role === 'user' ? (
                  <Communication professional={{
                    ...professional,
                    role: 'professional',
                    password: '',
                    showPhoneNumber: true,
                    showRequirements: true
                  } as ProfessionalProfile} />
                ) : (
                  <div>
                    {!currentUser && (
                      <div className="p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm text-center mb-3">
                        Login as a user to contact this professional
                      </div>
                    )}
                    <button
                      onClick={() => navigate('/login')}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-primary font-medium text-white hover:bg-primary/90"
                    >
                      <Phone size={16} />
                      <span>Call</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
              <h3 className="font-medium text-lg mb-4">About</h3>
              <p className="text-muted-foreground leading-relaxed">
                {professional.description || 'No description provided.'}
              </p>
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
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfessionalDetail;
