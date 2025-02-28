
import React, { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LocationFilterProps {
  onDistanceChange: (distance: number) => void;
  onLocationChange: (location: string) => void;
  className?: string;
}

const distanceOptions = [5, 10, 25, 50, 100];

const LocationFilter: React.FC<LocationFilterProps> = ({ 
  onDistanceChange, 
  onLocationChange,
  className 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [distance, setDistance] = useState(10);
  const [location, setLocation] = useState('');

  const handleDistanceSelect = (value: number) => {
    setDistance(value);
    onDistanceChange(value);
    setIsOpen(false);
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
    onLocationChange(e.target.value);
  };

  return (
    <div className={cn("relative", className)}>
      <div 
        className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full bg-primary/50 hover:bg-primary transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MapPin size={16} className="text-muted-foreground" />
        <span className="text-sm font-medium">{distance} km</span>
        <ChevronDown size={16} className={cn(
          "text-muted-foreground transition-transform",
          isOpen ? "rotate-180" : ""
        )} />
      </div>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 rounded-lg shadow-lg bg-background border border-border overflow-hidden z-50 animate-scale-in origin-top-right">
          <div className="p-3">
            <div className="mb-3">
              <label className="block text-xs text-muted-foreground mb-1">
                Your location
              </label>
              <div className="flex items-center rounded-md bg-muted/50 px-3 py-2">
                <MapPin size={16} className="mr-2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Enter your location"
                  className="w-full bg-transparent border-none outline-none text-sm"
                  value={location}
                  onChange={handleLocationChange}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs text-muted-foreground mb-1">
                Distance
              </label>
              <div className="grid grid-cols-3 gap-2">
                {distanceOptions.map((value) => (
                  <button
                    key={value}
                    className={cn(
                      "px-2 py-1.5 text-sm rounded-md transition-colors",
                      distance === value 
                        ? "bg-primary text-primary-foreground" 
                        : "hover:bg-muted/50 text-muted-foreground"
                    )}
                    onClick={() => handleDistanceSelect(value)}
                  >
                    {value} km
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationFilter;
