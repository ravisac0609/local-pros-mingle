
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Grid2X2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainCategories } from '@/data/categoryHierarchy';

const CategoryDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/category/${categoryId}`);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative">
      <button 
        className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-muted/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Grid2X2 size={18} />
        <span className="hidden md:inline text-sm font-medium">Categories</span>
        <ChevronDown 
          size={16} 
          className={cn(
            "transition-transform", 
            isOpen ? "rotate-180" : ""
          )} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 max-h-96 overflow-y-auto bg-background border border-border rounded-lg shadow-lg z-50 animate-scale-in">
          <div className="py-1">
            {mainCategories.map((category) => (
              <button
                key={category.id}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors"
                onClick={() => handleCategoryClick(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryDropdown;
