
import React from 'react';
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
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ 
  categories, 
  title, 
  className 
}) => {
  return (
    <div className={className}>
      {title && (
        <h2 className="text-2xl font-medium mb-6">{title}</h2>
      )}
      
      <div className={cn(
        "grid-layout",
      )}>
        {categories.map((category) => (
          <ProfessionCard
            key={category.id}
            id={category.id}
            name={category.name}
            iconUrl={category.iconUrl}
            count={category.count}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
