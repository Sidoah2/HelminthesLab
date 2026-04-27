import React, { useEffect, useRef } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { TrendingUp, Activity, Users, Database, ShieldAlert, Cpu } from 'lucide-react';
import { analyticsData } from '../data/analyticsData';
import gsap from 'gsap';

const Analytics = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-card", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
      });
      
      gsap.from(".chart-container", {
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.4
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const COLORS = ['#10b981', '#059669', '#34d399', '#065f46', '#064e3b'];

  return (
    <div ref={containerRef} className="min-h-screen pt-28 sm:pt-40 pb-20 px-6 container mx-auto bg-black text-white">
      <div className="relative mb-16 sm:mb-24 lg:pl-10 border-l-2 border-emerald-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Database className="text-emerald-400 w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <div>
            <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-[8px] sm:text-[10px]">Real-Time Epidemiological Stream</span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none italic">
              RESEARCH <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-white to-white/10">DASHBOARD.</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          { label: "TOTAL RECORDED CASES", value: "14,282", change: "+12.5%", icon: <Activity className="text-emerald-500" /> },
          { label: "LABORATORY ACCURACY", value: "99.2%", change: "+0.4%", icon: <Cpu className="text-emerald-500" /> },
          { label: "DIAGNOSTIC SESSIONS", value: "8,450", change: "+42%", icon: <TrendingUp className="text-emerald-500" /> },
          { label: "THRESHOLD ALERTS", value: "12", change: "STABLE", icon: <ShieldAlert className="text-emerald-500" /> },
        ].map((stat, i) => (
          <div key={i} className="stat-card glass-card p-8 border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white/5 border border-white/10">{stat.icon}</div>
              <span className="text-[10px] font-black text-emerald-400">{stat.change}</span>
            </div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-2">{stat.label}</p>
            <h3 className="text-4xl font-black italic tracking-tighter">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Evolution Chart */}
        <div className="lg:col-span-8 chart-container glass-card p-10 border-white/5 bg-white/[0.01]">
          <h3 className="text-xl font-black uppercase tracking-tighter italic mb-10 flex items-center gap-4">
            <TrendingUp size={20} className="text-emerald-500" />
            Seasonal Infection Patterns
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData.monthlyEvolution}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="month" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px', textTransform: 'uppercase', fontStyle: 'italic' }}
                />
                <Area type="monotone" dataKey="cases" stroke="#10b981" fillOpacity={1} fill="url(#colorCases)" strokeWidth={3} />
                <Area type="monotone" dataKey="risk" stroke="#059669" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Species Distribution */}
        <div className="lg:col-span-4 chart-container glass-card p-10 border-white/5 bg-white/[0.01]">
          <h3 className="text-xl font-black uppercase tracking-tighter italic mb-10 flex items-center gap-4">
            <Activity size={20} className="text-emerald-500" />
            Taxon Distribution
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData.distribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analyticsData.distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4">
            {analyticsData.distribution.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="text-white/40">{item.value} Units</span>
              </div>
            ))}
          </div>
        </div>

        {/* Species Trends List */}
        <div className="lg:col-span-12 chart-container glass-card p-10 border-white/5 bg-white/[0.01]">
            <h3 className="text-xl font-black uppercase tracking-tighter italic mb-10">Long-Term Prevalence Trends_</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {analyticsData.speciesTrends.map((trend, i) => (
                    <div key={i} className="p-6 border border-white/5 bg-black hover:border-emerald-500/30 transition-all group">
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 mb-4">{trend.species}</p>
                        <div className="flex justify-between items-end">
                            <span className="text-3xl font-black italic">{trend.prevalence}%</span>
                            <span className={trend.growth.startsWith('+') ? "text-emerald-400 text-[10px] font-bold" : "text-red-400 text-[10px] font-bold"}>
                                {trend.growth}
                            </span>
                        </div>
                        <div className="mt-4 h-1 w-full bg-white/5 overflow-hidden">
                            <div className="h-full bg-emerald-500 transition-all duration-1000 group-hover:w-full" style={{ width: `${trend.prevalence}%` }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
