
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Filter, Search as SearchIcon, ArrowLeft, X } from 'lucide-react';
import Header from '@/components/Header';
import { cn } from '@/lib/utils';
import { getMainCategoryById, getSubcategoriesForMainCategory } from '@/data/categoryHierarchy';
import ProfessionCard from '@/components/ProfessionCard';

const CategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  
  // Get the main category data
  const mainCategory = categoryId ? getMainCategoryById(categoryId) : undefined;
  const subcategories = categoryId ? getSubcategoriesForMainCategory(categoryId) : [];
  
  // Filter subcategories based on search query
  const filteredSubcategories = subcategories.filter(subcategory => 
    subcategory.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    selectedSubcategories.includes(subcategory.id)
  );
  
  useEffect(() => {
    // Simulate loading for smooth animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  
  // Clear search
  const handleClearSearch = () => {
    setSearchQuery('');
  };
  
  // Toggle subcategory selection
  const handleSubcategoryToggle = (subCategoryId: string) => {
    setSelectedSubcategories(prev => {
      if (prev.includes(subCategoryId)) {
        return prev.filter(id => id !== subCategoryId);
      } else {
        return [...prev, subCategoryId];
      }
    });
  };
  
  // Navigate to professionals page with selected subcategory
  const handleSubcategoryClick = (subCategoryId: string) => {
    navigate(`/professionals?subcategory=${subCategoryId}`);
  };
  
  if (!mainCategory) {
    return (
      <div className="page-container">
        <Header />
        <main className="container-fluid pt-28">
          <div className="text-center py-12">
            <h1 className="text-2xl font-semibold mb-4">Category not found</h1>
            <p className="text-muted-foreground mb-6">The category you are looking for does not exist.</p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full"
            >
              <ArrowLeft size={16} />
              <span>Go back home</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-container pb-20 md:pb-0">
      <Header />
      
      <main className={`container-fluid pt-28 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="animate-slide-up">
          <div className="mb-6">
            <Link
              to="/"
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            
            <h1 className="text-3xl font-semibold mt-2 mb-2">{mainCategory.name}</h1>
            <p className="text-muted-foreground">
              {subcategories.length} subcategories available
            </p>
          </div>
          
          {/* Search and Filter */}
          <div className="mb-8">
            <div className="relative mb-4">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                <SearchIcon size={18} />
              </div>
              
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search subcategories..."
                className="w-full pl-10 pr-16 py-3 bg-primary/50 rounded-full border-none outline-none focus:ring-2 ring-ring/20"
              />
              
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-14 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={16} />
                </button>
              )}
              
              <button
                type="button"
                onClick={() => setFiltersVisible(!filtersVisible)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Filter size={18} />
              </button>
            </div>
            
            {/* Additional Filters */}
            {filtersVisible && (
              <div className="p-4 bg-background rounded-xl border border-border shadow-subtle animate-slide-down mb-4">
                <h3 className="text-sm font-medium mb-3">Popular subcategories</h3>
                <div className="flex flex-wrap gap-2">
                  {subcategories.slice(0, 8).map((subcategory) => (
                    <button
                      key={subcategory.id}
                      type="button"
                      onClick={() => handleSubcategoryToggle(subcategory.id)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                        selectedSubcategories.includes(subcategory.id)
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {subcategory.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Display Subcategories */}
          <div className="grid-layout">
            {filteredSubcategories.length > 0 ? (
              filteredSubcategories.map((subcategory) => (
                <div 
                  key={subcategory.id} 
                  onClick={() => handleSubcategoryClick(subcategory.id)}
                  className="cursor-pointer"
                >
                  <ProfessionCard
                    id={subcategory.id}
                    name={subcategory.name}
                    iconUrl={subcategory.iconUrl || "https://cdn-icons-png.flaticon.com/512/4520/4520862.png"}
                    count={subcategory.count || Math.floor(Math.random() * 20) + 5} // Random count between 5 and 25 if not provided
                  />
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 bg-muted/20 rounded-xl">
                <p className="text-lg">No subcategories found</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try a different search term or clear your filters
                </p>
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="mt-4 px-4 py-2 bg-muted rounded-md text-sm hover:bg-muted/80 transition-colors"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CategoryPage;
