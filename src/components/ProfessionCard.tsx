
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface ProfessionCardProps {
  id: string;
  name: string;
  iconUrl: string;
  count: number;
}

const ProfessionCard: React.FC<ProfessionCardProps> = ({ 
  id, 
  name, 
  iconUrl, 
  count 
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  return (
    <Link 
      to={`/professionals?category=${id}`}
      className="group"
    >
      <div className={cn(
        "relative overflow-hidden rounded-2xl bg-white border border-border shadow-subtle hover-lift",
        "transition-all duration-300",
        "group-hover:border-gray-300"
      )}>
        <div className="p-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 mb-4 rounded-full bg-primary/50 flex items-center justify-center">
            <img
              src={iconUrl}
              alt={name}
              className={cn(
                "w-8 h-8 object-contain lazy-image",
                imageLoaded ? "loaded" : ""
              )}
              onLoad={() => setImageLoaded(true)}
            />
          </div>
          
          <h3 className="font-medium text-lg mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground">{count} professionals</p>
        </div>
        
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-transparent to-transparent",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        )} />
      </div>
    </Link>
  );
};

export default ProfessionCard;
