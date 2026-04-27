import { useState, useMemo } from 'react';
import { TrendingUp, Users, Clock, MessageSquare, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';
import { SECTORS, getSectorChartData, generateParetoAnalysis } from '../data';

export const MetricsGrid = ({ reviewsData }: { reviewsData: Record<string, any[]> }) => {
  const [expandedReview, setExpandedReview] = useState<string | null>(null);

  const allSectorChartData = useMemo(() => {
    return SECTORS.map(sector => {
      const sectorReviews = reviewsData[sector] || [];
      return {
        sector,
        data: getSectorChartData(sectorReviews),
        analysis: generateParetoAnalysis(sectorReviews)
      };
    });
  }, [reviewsData]);

  const toggleReview = (sector: string) => {
    if (expandedReview === sector) setExpandedReview(null);
    else setExpandedReview(sector);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Top Mini Cards */}
      <div className="grid grid-cols-3 gap-4">
        <MiniCard title="Total Projected" value="$165K" icon={<TrendingUp size={20} />} bgClass="bg-lime-400" textClass="text-black" iconClass="bg-lime-500/20" />
        <MiniCard title="Total Base" value="100+" icon={<Users size={20} />} bgClass="bg-orange-500" textClass="text-white" iconClass="bg-orange-600/30" />
        <MiniCard title="Avg Retention" value="92.4%" icon={<Clock size={20} />} bgClass="bg-crimson-500" textClass="text-white" iconClass="bg-crimson-600/30" />
      </div>

      {/* 5 Sector Graphs with Analysis */}
      <div className="flex flex-col gap-4">
        {allSectorChartData.map((item, idx) => (
          <div key={idx} className="bg-[#1E1E1E] rounded-3xl p-5 border border-gray-800 hover:border-gray-600 transition-colors">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white font-semibold text-base">{item.sector}</h3>
              <div className="text-xs font-bold text-lime-400 bg-lime-400/10 px-2 py-1 rounded-md border border-lime-400/20">
                Active
              </div>
            </div>
            
            <div className="h-[80px] w-full -mx-1 mb-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={item.data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`color${idx}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={idx % 2 === 0 ? "#D4FF14" : "#4F46E5"} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={idx % 2 === 0 ? "#D4FF14" : "#4F46E5"} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#121212', borderColor: '#333', borderRadius: '12px', padding: '4px 8px' }}
                    itemStyle={{ color: '#fff', fontSize: '12px' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Area type="monotone" dataKey="value" stroke={idx % 2 === 0 ? "#D4FF14" : "#4F46E5"} strokeWidth={2} fillOpacity={1} fill={`url(#color${idx})`} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[#121212] p-3 rounded-xl border border-gray-800/50">
              <p className="text-gray-400 text-xs leading-relaxed">
                <span className="text-white font-semibold mr-1">Analysis:</span> 
                {item.analysis}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Sector Reviews Card */}
      <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white font-semibold text-lg">Sector Reviews</h2>
          <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">250 Total</span>
        </div>
        
        <div className="flex flex-col gap-4">
          {SECTORS.map((sector, idx) => {
            const sectorRevs = reviewsData[sector];
            const avgRating = (sectorRevs.reduce((acc, r) => acc + r.rating, 0) / sectorRevs.length).toFixed(1);
            const isExpanded = expandedReview === sector;
            
            return (
              <div key={idx} className="flex flex-col border border-gray-800 rounded-2xl overflow-hidden bg-[#121212]">
                <div 
                  className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800/30 transition-colors"
                  onClick={() => toggleReview(sector)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#1E1E1E] border border-gray-700 flex items-center justify-center text-gray-400">
                      <MessageSquare size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{sector}</p>
                      <p className="text-xs text-gray-500">{sectorRevs.length} Reviews</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 bg-[#1E1E1E] px-3 py-1.5 rounded-full border border-gray-700">
                      <Star size={12} className="text-orange-500 fill-orange-500" />
                      <span className="text-xs font-semibold text-white">{avgRating}</span>
                    </div>
                    {isExpanded ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                  </div>
                </div>
                
                {isExpanded && (
                  <div className="p-4 pt-0 border-t border-gray-800 bg-[#1E1E1E]">
                    <p className="text-xs font-semibold text-lime-400 mb-3 mt-3">Recent Feedback:</p>
                    <div className="flex flex-col gap-3 max-h-48 overflow-y-auto no-scrollbar">
                      {sectorRevs.slice(0, 3).map((rev, i) => (
                        <div key={i} className="bg-[#121212] p-3 rounded-xl border border-gray-800/50">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-gray-300 text-xs font-bold">{rev.user}</span>
                            <div className="flex items-center gap-1">
                              {Array(rev.rating).fill(0).map((_, j) => (
                                <Star key={j} size={8} className="text-orange-500 fill-orange-500" />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-400 text-xs italic">"{rev.text}"</p>
                          <p className="text-gray-600 text-[10px] mt-1 text-right">{rev.date}</p>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-3 py-2 text-xs font-bold text-gray-400 hover:text-white bg-[#121212] rounded-lg transition-colors">
                      View All 50 Reviews
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

    </div>
  );
};

const MiniCard = ({ title, value, icon, bgClass, textClass, iconClass }: any) => {
  return (
    <div className={`${bgClass} rounded-3xl p-5 flex flex-col justify-between aspect-[4/3] shadow-lg relative overflow-hidden group hover:scale-105 transition-transform duration-300 cursor-pointer`}>
      <div className="flex justify-between items-start z-10">
        <div className={`p-2 rounded-xl ${iconClass} ${textClass}`}>
          {icon}
        </div>
      </div>
      <div className="z-10 mt-auto">
        <p className={`text-sm opacity-80 mb-1 font-medium ${textClass}`}>{title}</p>
        <h3 className={`text-2xl font-bold tracking-tight ${textClass}`}>{value}</h3>
      </div>
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
    </div>
  );
};
