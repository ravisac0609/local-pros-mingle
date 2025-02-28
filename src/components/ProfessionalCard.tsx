
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import CallButton from './CallButton';

interface ProfessionalCardProps {
  id: string;
  name: string;
  profession: string;
  rating: number;
  reviews: number;
  distance: number;
  imageUrl: string;
  phone: string;
}

const ProfessionalCard: React.FC<ProfessionalCardProps> = ({
  id,
  name,
  profession,
  rating,
  reviews,
  distance,
  imageUrl,
  phone
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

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
        
        <CallButton phone={phone} />
      </div>
    </div>
  );
};

export default ProfessionalCard;
