
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, professionals } from '@/data/mockData';
import CategoryGrid from '@/components/CategoryGrid';
import ProfessionalCard from '@/components/ProfessionalCard';
import Header from '@/components/Header';
import { ArrowLeft } from 'lucide-react';

const Professionals = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Simulate loading for smooth animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Update selected category when URL param changes
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);
  
  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchParams({ category: categoryId });
  };
  
  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSearchParams({});
  };
  
  // Filter professionals by selected category
  const filteredProfessionals = selectedCategory 
    ? professionals.filter(pro => pro.categoryId === selectedCategory)
    : [];
    
  const selectedCategoryName = selectedCategory 
    ? categories.find(cat => cat.id === selectedCategory)?.name 
    : null;

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {selectedCategory ? (
          <div className="animate-slide-up">
            <button
              onClick={handleBackToCategories}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Back to categories</span>
            </button>
            
            <h1 className="text-3xl font-semibold mb-2">{selectedCategoryName}</h1>
            <p className="text-muted-foreground mb-8">
              {filteredProfessionals.length} professional{filteredProfessionals.length !== 1 ? 's' : ''} available
            </p>
            
            {filteredProfessionals.length > 0 ? (
              <div className="grid-layout">
                {filteredProfessionals.map((professional) => (
                  <ProfessionalCard
                    key={professional.id}
                    id={professional.id}
                    name={professional.name}
                    profession={professional.profession}
                    rating={professional.rating}
                    reviews={professional.reviews}
                    distance={professional.distance}
                    imageUrl={professional.imageUrl}
                    phone={professional.phone}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-muted/20 rounded-xl">
                <p className="text-lg">No professionals found in this category</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try selecting a different category or search for specific professionals
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="animate-slide-up">
            <h1 className="text-3xl font-semibold mb-8">Browse Categories</h1>
            
            <CategoryGrid 
              categories={categories}
              className="mb-12"
              onCategoryClick={handleCategoryClick}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Professionals;
