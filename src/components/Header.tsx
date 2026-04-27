import { Search, Plus, Bell } from 'lucide-react';

interface HeaderProps {
  activeCategory: string;
  onAddClick: () => void;
}

export const Header = ({ activeCategory, onAddClick }: HeaderProps) => {
  return (
    <div className="flex flex-col gap-6 mb-8 border-b border-gray-800 pb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-3xl font-bold text-white tracking-wide">{activeCategory} Dashboard</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search in category..." 
              className="bg-[#1E1E1E] text-white pl-12 pr-4 py-2.5 rounded-full border border-gray-800 focus:outline-none focus:border-gray-600 focus:ring-1 focus:ring-gray-600 transition-all w-64"
            />
          </div>
          
          <button 
            onClick={onAddClick}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:bg-gray-200 active:scale-95 transition-all"
          >
            <Plus size={20} strokeWidth={2.5} />
          </button>
          
          <button className="w-10 h-10 rounded-full bg-[#1E1E1E] border border-gray-800 flex items-center justify-center text-white hover:bg-gray-800 active:scale-95 transition-all relative">
            <Bell size={18} />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-crimson-500 rounded-full border-2 border-[#1E1E1E]"></span>
          </button>
        </div>
      </div>
    </div>
  );
};
