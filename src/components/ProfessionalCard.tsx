
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Phone, MessageSquare, Eye, EyeOff, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

interface ProfessionalCardProps {
  id: string;
  name: string;
  profession: string;
  rating: number;
  reviews: number;
  distance: number;
  imageUrl: string;
  phone: string;
  showPhoneNumber?: boolean;
}

const ProfessionalCard: React.FC<ProfessionalCardProps> = ({
  id,
  name,
  profession,
  rating,
  reviews,
  distance,
  imageUrl,
  phone,
  showPhoneNumber = true
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { currentUser } = useAuth();

  const handleCall = () => {
    if (!currentUser) {
      toast.error('Please login to call professionals');
      return;
    }
    
    if (!showPhoneNumber) {
      toast.info('This professional prefers messages at this time');
      return;
    }
    
    window.location.href = `tel:${phone}`;
  };
  
  const handleMessage = () => {
    if (!currentUser) {
      toast.error('Please login to message professionals');
      return;
    }
    
    // Navigate to professional detail with messaging tab open
    window.location.href = `/professional/${id}?action=message`;
    toast.success(`Starting conversation with ${name}`);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${name} - ${profession}`,
        text: `Check out ${name}, a professional ${profession} on LocalPros!`,
        url: `${window.location.origin}/professional/${id}`
      })
      .then(() => toast.success('Shared successfully'))
      .catch((error) => toast.error('Error sharing: ' + error));
    } else {
      // Fallback for browsers that don't support navigator.share
      navigator.clipboard.writeText(`${window.location.origin}/professional/${id}`)
        .then(() => toast.success('Profile link copied to clipboard'))
        .catch(() => toast.error('Failed to copy link'));
    }
  };

  return (
    <div className={cn(
      "overflow-hidden rounded-2xl bg-white border border-border shadow-subtle transition-all duration-300",
      "hover:border-gray-300 hover:shadow-md"
    )}>
      <Link to={`/professional/${id}`} className="block">
        <div className="relative h-44 overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className={cn(
              "w-full h-full object-cover lazy-image",
              imageLoaded ? "loaded" : ""
            )}
            onLoad={() => setImageLoaded(true)}
          />
          
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span>{rating}</span>
            <span className="opacity-70">({reviews})</span>
          </div>
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/professional/${id}`} className="block">
          <h3 className="font-medium text-lg truncate">{name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{profession}</p>
          
          <div className="flex items-center text-xs text-muted-foreground mb-4">
            <MapPin size={12} className="mr-1" />
            <span>{distance} km away</span>
          </div>
        </Link>
        
        <div className="flex gap-2">
          <button
            onClick={handleCall}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full font-medium text-sm transition-colors",
              showPhoneNumber 
                ? "bg-yellow-400 text-black hover:bg-yellow-500" 
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            )}
          >
            <Phone size={14} />
            <span>Call</span>
            {!showPhoneNumber && <EyeOff size={14} className="ml-1" />}
          </button>
          
          <button
            onClick={handleMessage}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-yellow-200 text-black font-medium text-sm hover:bg-yellow-300 transition-colors"
          >
            <MessageSquare size={14} />
            <span>Message</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center justify-center p-2 rounded-full bg-yellow-100 text-black hover:bg-yellow-200 transition-colors"
            aria-label="Share profile"
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalCard;
