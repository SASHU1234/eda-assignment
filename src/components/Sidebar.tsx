import { Settings, Hash, DollarSign, Home } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SECTORS } from '../data';

export const Sidebar = ({ activeCategory, setActiveCategory }: { activeCategory: string, setActiveCategory: (cat: string) => void }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col py-8 bg-[#121212] border-r border-[#1E1E1E] z-50">
      
      {/* Brand Logo area in sidebar */}
      <div className="flex items-center gap-3 px-8 mb-10">
        <div className="w-10 h-10 rounded-full bg-lime-400 flex items-center justify-center text-black flex-shrink-0">
          <DollarSign size={20} strokeWidth={3} />
        </div>
        <h1 className="text-xl font-bold text-white tracking-wide">ParetoInsight</h1>
      </div>

      {/* Home Navigation */}
      <div className="px-4 mb-2">
        <button 
          onClick={() => navigate('/')}
          className={`flex items-center gap-3 px-4 py-3 w-full rounded-2xl transition-all duration-300 group ${
            isHomePage
              ? 'bg-lime-400/10 text-lime-400 shadow-[0_0_15px_rgba(212,255,20,0.05)] border border-lime-400/20' 
              : 'text-gray-400 hover:text-white hover:bg-[#1E1E1E] border border-transparent'
          }`}
        >
          <Home size={18} className={isHomePage ? 'text-lime-400' : 'text-gray-500'} />
          <span className="font-medium text-sm">Home</span>
        </button>
      </div>

      <div className="px-6 mb-4 mt-4">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Categories</p>
      </div>

      <div className="flex flex-col gap-2 flex-1 px-4">
        {SECTORS.map((sector) => (
          <button 
            key={sector}
            onClick={() => {
              setActiveCategory(sector);
              navigate('/dashboard');
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
              !isHomePage && activeCategory === sector 
                ? 'bg-lime-400/10 text-lime-400 shadow-[0_0_15px_rgba(212,255,20,0.05)] border border-lime-400/20' 
                : 'text-gray-400 hover:text-white hover:bg-[#1E1E1E] border border-transparent'
            }`}
          >
            <Hash size={18} className={!isHomePage && activeCategory === sector ? 'text-lime-400' : 'text-gray-500'} />
            <span className="font-medium text-sm whitespace-nowrap">{sector}</span>
          </button>
        ))}
      </div>

      <div className="px-4 mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-2xl text-gray-400 hover:text-white hover:bg-[#1E1E1E] transition-all">
          <Settings size={18} />
          <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </aside>
  );
};
