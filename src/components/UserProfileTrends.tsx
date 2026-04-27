import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';

const activityData = [
  { day: 'Mon', top20: 2000, bottom80: 800 },
  { day: 'Tue', top20: 3500, bottom80: 900 },
  { day: 'Wed', top20: 2800, bottom80: 1200 },
  { day: 'Thu', top20: 4200, bottom80: 1000 },
  { day: 'Fri', top20: 3800, bottom80: 1500 },
  { day: 'Sat', top20: 5500, bottom80: 1100 },
  { day: 'Sun', top20: 6000, bottom80: 1300 },
];

export const UserProfileTrends = () => {
  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Profile Card */}
      <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-lime-400 to-lime-600 flex items-center justify-center p-0.5">
            <div className="w-full h-full rounded-full bg-[#121212] overflow-hidden flex items-center justify-center">
              <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover opacity-90" />
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">John Williams</h3>
            <p className="text-gray-500 text-xs">Last activity: 6 Dec, 2025 at 12:43 pm</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 bg-lime-400 rounded-2xl p-4 relative overflow-hidden group">
            <p className="text-black/70 text-xs font-semibold mb-1">Retained (LTV)</p>
            <h4 className="text-black font-bold text-xl">$84,333.0</h4>
            <div className="absolute top-4 right-4 bg-black/10 p-1.5 rounded-full text-black">
              <ArrowUpRight size={16} strokeWidth={3} />
            </div>
          </div>
          <div className="flex-1 bg-crimson-500 rounded-2xl p-4 relative overflow-hidden">
            <p className="text-white/70 text-xs font-semibold mb-1">Churned</p>
            <h4 className="text-white font-bold text-xl">$11,443.0</h4>
            <div className="absolute top-4 right-4 bg-black/20 p-1.5 rounded-full text-white">
              <ArrowDownRight size={16} strokeWidth={3} />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Activity Chart (Sparkline) */}
      <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800 flex flex-col justify-between aspect-square">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-white font-semibold text-base">Revenue Activity</h3>
          <div className="text-gray-400 hover:text-white cursor-pointer transition-colors">
            <Activity size={18} />
          </div>
        </div>

        <div className="h-[120px] w-full -mx-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTop20" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4FF14" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4FF14" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorBottom80" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF8A00" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FF8A00" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ backgroundColor: '#121212', borderColor: '#333', borderRadius: '12px' }}
                itemStyle={{ color: '#fff', fontSize: '12px' }}
                labelStyle={{ display: 'none' }}
                cursor={{ stroke: '#333', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Area type="monotone" dataKey="bottom80" stroke="#FF8A00" strokeWidth={3} fillOpacity={1} fill="url(#colorBottom80)" />
              <Area type="monotone" dataKey="top20" stroke="#D4FF14" strokeWidth={3} fillOpacity={1} fill="url(#colorTop20)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-between text-xs text-gray-500 font-medium px-2 mb-4">
          <span>Sat</span>
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
        </div>

        <div className="flex gap-4 border-t border-gray-800/50 pt-4 mt-auto">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-lime-400"></div>
              <span className="text-gray-400 text-xs">Top 20%</span>
            </div>
            <p className="text-white font-bold">$6,000</p>
          </div>
          <div className="flex-1 border-l border-gray-800/50 pl-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <span className="text-gray-400 text-xs">Bottom 80%</span>
            </div>
            <p className="text-white font-bold">$1,300</p>
          </div>
        </div>
      </div>

      {/* Transactions Card */}
      <div className="bg-[#1E1E1E] rounded-3xl p-6 border border-gray-800">
        <h3 className="text-white font-semibold text-base mb-4">Recent Conversions</h3>
        <div className="flex items-center justify-between group cursor-pointer hover:bg-gray-800/20 p-2 -mx-2 rounded-xl transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-lime-400/10 flex items-center justify-center text-lime-400 border border-lime-400/20">
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-gray-400 text-xs mb-0.5">22 Dec at 01:32 am</p>
              <div className="bg-gray-800 text-gray-300 text-[10px] font-bold px-2 py-0.5 rounded-full inline-block border border-gray-700">
                ENTERPRISE
              </div>
            </div>
          </div>
          <div className="text-lime-400 font-bold text-lg tracking-tight">
            +$44,500
          </div>
        </div>
      </div>

    </div>
  );
};
