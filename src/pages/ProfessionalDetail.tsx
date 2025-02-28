
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Phone, Clock, ChevronLeft } from 'lucide-react';
import Header from '@/components/Header';
import CallButton from '@/components/CallButton';
import { getProfessionalById } from '@/data/mockData';
import { cn } from '@/lib/utils';

const ProfessionalDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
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
    }
  }, [id, professional, navigate]);
  
  if (!professional) {
    return null;
  }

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
                <img
                  src={professional.imageUrl}
                  alt={professional.name}
                  className={cn(
                    "w-full aspect-square object-cover lazy-image",
                    imageLoaded ? "loaded" : ""
                  )}
                  onLoad={() => setImageLoaded(true)}
                />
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
                  <span>{professional.location} · {professional.distance} km away</span>
                </div>
                
                <div className="flex items-center text-sm text-muted-foreground mb-6">
                  <Clock size={14} className="mr-2" />
                  <span>Usually responds within 1 hour</span>
                </div>
                
                <CallButton phone={professional.phone} className="mb-2" />
                
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-muted font-medium hover:bg-muted/70 transition-colors">
                  Message
                </button>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
              <h3 className="font-medium text-lg mb-4">About</h3>
              <p className="text-muted-foreground leading-relaxed">{professional.description}</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle mb-6">
              <h3 className="font-medium text-lg mb-4">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {professional.specialties.map((specialty, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1.5 bg-primary rounded-full text-sm"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-border shadow-subtle">
              <h3 className="font-medium text-lg mb-4">Location</h3>
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                <p className="text-muted-foreground">Map view would be displayed here</p>
              </div>
              <p className="text-sm text-muted-foreground">{professional.location}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfessionalDetail;
