import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, CartesianGrid, Cell, ReferenceLine } from 'recharts';
import { Star, MessageSquareQuote, Maximize2, X } from 'lucide-react';
import { computeParetoData, generateParetoAnalysis } from '../data';

// Reusable Pareto chart — rendered both inline and in the fullscreen modal
const ParetoChart = ({ paretoData, height }: { paretoData: any[]; height: number }) => (
  <ResponsiveContainer width="100%" height={height}>
    <ComposedChart data={paretoData} margin={{ top: 20, right: 30, bottom: 40, left: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" vertical={false} />
      <XAxis
        dataKey="category"
        axisLine={false}
        tickLine={false}
        tick={{ fill: '#9CA3AF', fontSize: 10 }}
        angle={-25}
        textAnchor="end"
        interval={0}
        dy={10}
      />
      <YAxis
        yAxisId="left"
        axisLine={false}
        tickLine={false}
        tick={{ fill: '#9CA3AF', fontSize: 12 }}
        allowDecimals={false}
        label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#6B7280', fontSize: 11 }}
      />
      <YAxis
        yAxisId="right"
        orientation="right"
        axisLine={false}
        tickLine={false}
        tick={{ fill: '#9CA3AF', fontSize: 12 }}
        domain={[0, 100]}
        tickFormatter={(v: number) => `${v}%`}
        label={{ value: 'Cumulative %', angle: 90, position: 'insideRight', fill: '#6B7280', fontSize: 11 }}
      />
      <Tooltip
        contentStyle={{ backgroundColor: '#121212', borderColor: '#333', borderRadius: '12px' }}
        itemStyle={{ color: '#fff' }}
        formatter={(value: any, name: any) => {
          if (name === 'count') return [value, 'Complaints'];
          if (name === 'cumulativePercentage') return [`${value}%`, 'Cumulative'];
          return [value, name];
        }}
      />
      <ReferenceLine
        yAxisId="right"
        y={80}
        stroke="#FF3B30"
        strokeDasharray="6 4"
        strokeWidth={2}
        label={{ value: '80% Threshold', position: 'left', fill: '#FF3B30', fontSize: 11 }}
      />
      <Bar yAxisId="left" dataKey="count" barSize={28} radius={[4, 4, 0, 0]}>
        {paretoData.map((entry: any, index: number) => (
          <Cell key={`cell-${index}`} fill={entry.isVitalFew ? '#D4FF14' : '#4F46E5'} />
        ))}
      </Bar>
      <Line
        yAxisId="right"
        type="monotone"
        dataKey="cumulativePercentage"
        stroke="#FF8A00"
        strokeWidth={3}
        dot={{ r: 4, fill: '#FF8A00', stroke: '#121212', strokeWidth: 2 }}
      />
    </ComposedChart>
  </ResponsiveContainer>
);

const ChartLegend = () => (
  <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-800/50">
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-[#D4FF14]"></div>
      <span className="text-gray-400 text-xs">Vital Few (≤80%)</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-[#4F46E5]"></div>
      <span className="text-gray-400 text-xs">Trivial Many</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full bg-[#FF8A00]"></div>
      <span className="text-gray-400 text-xs">Cumulative %</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-6 h-0 border-t-2 border-dashed border-[#FF3B30]"></div>
      <span className="text-gray-400 text-xs">80% Cutoff</span>
    </div>
  </div>
);

export const CategoryView = ({ activeCategory, reviews }: { activeCategory: string, reviews: any[] }) => {
  const { paretoData, totalComplaints, totalReviews } = computeParetoData(reviews);
  const analysisText = generateParetoAnalysis(reviews);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [filterCategory, setFilterCategory] = useState("All");

  // Reset filter when changing main sectors
  useEffect(() => {
    setFilterCategory("All");
  }, [activeCategory]);

  const uniqueSubcategories = ["All", ...Array.from(new Set(reviews.map(r => r.issueCategory)))];
  const filteredReviews = filterCategory === "All" ? reviews : reviews.filter(r => r.issueCategory === filterCategory);

  // Close fullscreen on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    if (isFullscreen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  return (
    <div className="flex flex-col gap-8 w-full">

      {/* Fullscreen Modal Overlay */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col p-8 animate-fadeIn">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-semibold text-xl">
              Pareto Analysis — {activeCategory} — Complaint Categories
            </h3>
            <button
              onClick={() => setIsFullscreen(false)}
              className="w-10 h-10 rounded-full bg-[#1E1E1E] border border-gray-700 flex items-center justify-center text-white hover:bg-gray-800 active:scale-95 transition-all"
            >
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 bg-[#1E1E1E] rounded-3xl p-8 border border-gray-800">
            <ParetoChart paretoData={paretoData} height={500} />
            <ChartLegend />
          </div>
          <p className="text-gray-500 text-xs text-center mt-4">Press <kbd className="bg-gray-800 px-2 py-0.5 rounded text-gray-300 font-mono">Esc</kbd> or click ✕ to close</p>
        </div>
      )}
      
      {/* Top Section: Chart and Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Pareto Chart */}
        <div className="lg:col-span-2 bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-semibold text-lg">Pareto Analysis — Complaint Categories</h3>
            <div className="flex items-center gap-3">
              <span className="text-xs bg-lime-400/10 text-lime-400 px-3 py-1 rounded-full border border-lime-400/20 font-bold">
                {totalComplaints} of {totalReviews} Negative
              </span>
              <button
                onClick={() => setIsFullscreen(true)}
                title="Fullscreen"
                className="w-8 h-8 rounded-lg bg-[#121212] border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 active:scale-95 transition-all"
              >
                <Maximize2 size={14} />
              </button>
            </div>
          </div>
          
          <ParetoChart paretoData={paretoData} height={280} />
          <ChartLegend />
        </div>

        {/* AI Analysis Box */}
        <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-deepblue-500/20 flex items-center justify-center text-deepblue-500 border border-deepblue-500/30">
              <MessageSquareQuote size={18} />
            </div>
            <h3 className="text-white font-semibold text-lg">AI Analysis</h3>
          </div>
          
          <div className="bg-[#121212] p-5 rounded-2xl border border-gray-800/50 flex-1 flex flex-col justify-center">
            <p className="text-gray-300 text-sm leading-relaxed">
              {analysisText}
            </p>
          </div>
        </div>
      </div>

      {/* Raw Reviews Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Raw User Reviews</h3>
          <span className="text-sm text-gray-400 bg-[#1E1E1E] px-3 py-1 rounded-md border border-gray-800">
            {filteredReviews.length} Total Feedback
          </span>
        </div>

        {/* Dynamic Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {uniqueSubcategories.map((cat) => (
            <button
              key={cat as string}
              onClick={() => setFilterCategory(cat as string)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                filterCategory === cat
                  ? 'bg-[#D4FF14] text-black border border-[#D4FF14]'
                  : 'bg-[#1E1E1E] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-gray-300'
              }`}
            >
              {cat as string}
            </button>
          ))}
        </div>

        <motion.div 
          key={filterCategory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          {filteredReviews.map((rev) => (
            <div key={rev.id} className="bg-[#1E1E1E] p-5 rounded-2xl border border-gray-800 hover:border-gray-600 transition-colors flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#121212] border border-gray-700 flex items-center justify-center text-gray-300 font-bold text-xs uppercase">
                    {rev.user.substring(0, 2)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{rev.user}</p>
                    <p className="text-gray-500 text-[10px]">{rev.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-[#121212] px-2 py-1 rounded border border-gray-800">
                  <Star size={12} className="text-orange-500 fill-orange-500" />
                  <span className="text-xs font-bold text-white">{rev.rating}.0</span>
                </div>
              </div>

              {/* Issue category tag */}
              <div className="mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  rev.rating <= 3
                    ? 'bg-crimson-500/10 text-crimson-500 border-crimson-500/20'
                    : 'bg-lime-400/10 text-lime-400 border-lime-400/20'
                }`}>
                  {rev.issueCategory}
                </span>
              </div>
              
              <p className="text-gray-300 text-sm italic mt-2 leading-relaxed flex-1">
                "{rev.text}"
              </p>
            </div>
          ))}
        </motion.div>
      </div>

    </div>
  );
};
