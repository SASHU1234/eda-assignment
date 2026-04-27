import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CategoryView } from './components/CategoryView';
import { AddReviewModal } from './components/AddReviewModal';
import { HeroSection } from './components/HeroSection';
import { ExplanationSection } from './components/ExplanationSection';
import { SECTORS, initialReviewsData } from './data';

function App() {
  const [activeCategory, setActiveCategory] = useState(SECTORS[0]);
  const [reviewsData, setReviewsData] = useState(initialReviewsData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeReviews = reviewsData[activeCategory] || [];
  
  // Extract unique categories for the active sector to populate the modal dropdown
  const uniqueCategories = Array.from(new Set(activeReviews.map(r => r.issueCategory)));

  const handleAddReview = (newReview: any) => {
    setReviewsData(prev => {
      const updatedSectorReviews = [newReview, ...prev[activeCategory]];
      return { ...prev, [activeCategory]: updatedSectorReviews };
    });
  };

  return (
    <BrowserRouter>
      <div className="flex bg-[#121212] min-h-screen text-white font-sans selection:bg-lime-400/30 selection:text-lime-400">
        <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        
        {/* Increased left margin to ml-64 because sidebar is wider */}
        <main className="ml-64 flex-1 h-screen overflow-y-auto overflow-x-hidden no-scrollbar">
          <Routes>
            {/* Hero Section / Home Page */}
            <Route path="/" element={
              <div className="flex flex-col w-full">
                <HeroSection />
                <ExplanationSection />
              </div>
            } />
            
            {/* Dashboard View */}
            <Route path="/dashboard" element={
              <div className="max-w-[1600px] mx-auto p-8 lg:p-10">
                <Header activeCategory={activeCategory} onAddClick={() => setIsModalOpen(true)} />
                
                {/* Main Category Content */}
                <div className="mt-8">
                  <CategoryView activeCategory={activeCategory} reviews={activeReviews} />
                </div>
              </div>
            } />
          </Routes>
        </main>

        <AddReviewModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddReview}
          categories={uniqueCategories}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
