
import React from 'react';
import { Link } from 'react-router-dom';
import ProfessionCard from './ProfessionCard';
import { cn } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
  iconUrl: string;
  count: number;
}

interface CategoryGridProps {
  categories: Category[];
  title?: string;
  className?: string;
  viewAllLink?: string;
  limit?: number;
  onCategoryClick?: (id: string) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ 
  categories, 
  title, 
  className,
  viewAllLink,
  limit,
  onCategoryClick
}) => {
  // If limit is provided, only show that many categories
  const displayCategories = limit ? categories.slice(0, limit) : categories;
  
  return (
    <div className={className}>
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-medium">{title}</h2>
          
          {viewAllLink && (
            <Link 
              to={viewAllLink} 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View all ({categories.length})
            </Link>
          )}
        </div>
      )}
      
      <div className={cn(
        "grid-layout",
      )}>
        {displayCategories.map((category) => (
          onCategoryClick ? (
            <div key={category.id} onClick={() => onCategoryClick(category.id)}>
              <ProfessionCard
                id={category.id}
                name={category.name}
                iconUrl={category.iconUrl}
                count={category.count}
              />
            </div>
          ) : (
            <ProfessionCard
              key={category.id}
              id={category.id}
              name={category.name}
              iconUrl={category.iconUrl}
              count={category.count}
            />
          )
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
