
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SearchBar from '@/components/SearchBar';
import LocationFilter from '@/components/LocationFilter';
import ProfessionalCard from '@/components/ProfessionalCard';
import Header from '@/components/Header';
import { 
  categories, 
  professionals, 
  getProfessionalsByCategory,
  searchProfessionals 
} from '@/data/mockData';
import { cn } from '@/lib/utils';

const Professionals = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState(categoryParam || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProfessionals, setFilteredProfessionals] = useState(professionals);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Simulate loading for smooth animations
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Filter professionals when category or search changes
  useEffect(() => {
    let result = professionals;
    
    // Filter by category
    if (activeCategory !== 'all') {
      result = getProfessionalsByCategory(activeCategory);
    }
    
    // Filter by search if applicable
    if (searchQuery) {
      result = searchProfessionals(searchQuery).filter(pro => 
        activeCategory === 'all' || pro.categoryId === activeCategory
      );
    }
    
    setFilteredProfessionals(result);
  }, [activeCategory, searchQuery]);
  
  // Update active category when URL parameter changes
  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);
  
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };
  
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
  };
  
  const handleDistanceChange = (distance: number) => {
    // In a real app, we would use this to update results
    console.log(`Distance set to: ${distance}km`);
  };
  
  const handleLocationChange = (location: string) => {
    // In a real app, we would use this to update results
    console.log(`Location set to: ${location}`);
  };

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-4">Find Professionals</h1>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-6">
            <SearchBar 
              onSearch={handleSearch} 
              placeholder="Search by name or service..." 
              className="flex-1" 
            />
            <LocationFilter 
              onDistanceChange={handleDistanceChange}
              onLocationChange={handleLocationChange}
            />
          </div>
          
          <div className="overflow-x-auto pb-2 -mx-4 px-4">
            <div className="flex space-x-2 min-w-max">
              <CategoryButton 
                id="all" 
                name="All" 
                isActive={activeCategory === 'all'} 
                onClick={() => handleCategoryChange('all')} 
              />
              
              {categories.map((category) => (
                <CategoryButton 
                  key={category.id}
                  id={category.id}
                  name={category.name}
                  isActive={activeCategory === category.id}
                  onClick={() => handleCategoryChange(category.id)}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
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
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No professionals found matching your criteria.</p>
              <p className="text-sm mt-2">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

interface CategoryButtonProps {
  id: string;
  name: string;
  isActive: boolean;
  onClick: () => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ id, name, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
        isActive 
          ? "bg-primary text-primary-foreground" 
          : "bg-muted/50 text-muted-foreground hover:bg-muted"
      )}
    >
      {name}
    </button>
  );
};

export default Professionals;
