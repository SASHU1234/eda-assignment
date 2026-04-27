import { useState } from 'react';
import { Target, DollarSign, LifeBuoy } from 'lucide-react';

export const DetailedStats = () => {
  const [activeTab, setActiveTab] = useState('Segments');

  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* List Widgets Stack */}
      <div className="flex flex-col gap-4">
        <ListWidget title="Top Segment Contribution" value="34%" icon={<Target size={18} />} iconColor="text-lime-400" badge="+4.5%" />
        <ListWidget title="Customer Acquisition Cost" value="$430" icon={<DollarSign size={18} />} iconColor="text-white" />
        <ListWidget title="Active Support Tickets" value="35" icon={<LifeBuoy size={18} />} iconColor="text-orange-500" />
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-800 pb-2 mt-2">
        {['Segments', 'Users', 'Revenue'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-medium text-sm pb-2 -mb-[9px] transition-colors ${
              activeTab === tab 
                ? 'text-lime-400 border-b-2 border-lime-400' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Dynamic Content Based on Tab */}
      <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800 min-h-[220px]">
        {activeTab === 'Segments' && (
          <>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-white font-semibold text-lg">E-Commerce (Top)</h3>
                <p className="text-gray-400 text-sm mt-1">High Value Cohort</p>
              </div>
              <span className="bg-white text-black text-xs font-bold px-2 py-1 rounded-md">x2.0 LTV</span>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-xs font-medium mb-2">
                <span className="text-lime-400">35% Revenue Share</span>
                <span className="text-gray-500">100%</span>
              </div>
              <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-lime-400 w-[35%] shadow-[0_0_10px_rgba(212,255,20,0.5)] rounded-full"></div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-800/50">
              <div>
                <p className="text-gray-400 text-xs mb-1">Active Users</p>
                <p className="text-white font-semibold">12,267</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs mb-1">Funds Generated</p>
                <p className="text-lime-400 font-semibold">$1.2M</p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'Users' && (
          <div className="flex flex-col items-center justify-center h-full text-center py-6">
            <h3 className="text-white font-semibold text-lg mb-2">User Demographics</h3>
            <p className="text-gray-400 text-sm mb-4">Detailed breakdown of your user base across all sectors.</p>
            <div className="w-full h-2 bg-gradient-to-r from-lime-400 via-orange-500 to-crimson-500 rounded-full"></div>
            <div className="flex justify-between w-full mt-4 text-xs font-medium text-gray-400">
              <span>North America (45%)</span>
              <span>Europe (30%)</span>
              <span>Asia (25%)</span>
            </div>
          </div>
        )}

        {activeTab === 'Revenue' && (
          <div className="flex flex-col items-center justify-center h-full text-center py-6">
            <h3 className="text-white font-semibold text-lg mb-2">Revenue Growth</h3>
            <p className="text-gray-400 text-sm mb-4">+15% Month-over-Month across all top segments.</p>
            <div className="flex items-center gap-4">
              <div className="bg-lime-400/10 p-4 rounded-2xl border border-lime-400/20">
                <p className="text-lime-400 font-bold text-2xl">$4.5M</p>
                <p className="text-gray-400 text-xs mt-1">MRR</p>
              </div>
              <div className="bg-orange-500/10 p-4 rounded-2xl border border-orange-500/20">
                <p className="text-orange-500 font-bold text-2xl">$54M</p>
                <p className="text-gray-400 text-xs mt-1">ARR</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top Customers Row */}
      <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-4">
          <h3 className="text-white font-medium text-sm">Top Customers</h3>
          <span className="bg-lime-400/10 text-lime-400 text-xs px-2 py-0.5 rounded font-bold border border-lime-400/20">PRO (4)</span>
        </div>
        <div className="flex items-center">
          <div className="flex -space-x-3 mr-4">
            <Avatar color="bg-orange-500" text="A" />
            <Avatar color="bg-deepblue-500" text="B" />
            <Avatar color="bg-crimson-500" text="C" />
            <Avatar color="bg-lime-500" text="D" textClass="text-black" />
          </div>
          <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold hover:scale-105 active:scale-95 transition-transform">
            +14
          </button>
        </div>
      </div>

    </div>
  );
};

const ListWidget = ({ title, value, icon, iconColor, badge }: any) => {
  return (
    <div className="border border-gray-800 rounded-3xl p-4 flex items-center justify-between hover:bg-gray-800/30 transition-colors cursor-pointer group">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center ${iconColor} bg-[#121212] group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <span className="text-gray-300 font-medium text-sm">{title}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-white font-bold">{value}</span>
        {badge && (
          <span className="bg-lime-400/10 text-lime-400 text-xs font-bold px-2 py-1 rounded-md border border-lime-400/20">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
};

const Avatar = ({ color, text, textClass = "text-white" }: any) => (
  <div className={`w-8 h-8 rounded-full ${color} border-2 border-[#1E1E1E] flex items-center justify-center ${textClass} text-xs font-bold z-10 hover:z-20 relative hover:-translate-y-1 transition-transform cursor-pointer`}>
    {text}
  </div>
);
