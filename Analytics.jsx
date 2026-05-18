import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Download, 
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell
} from 'recharts';
import axios from 'axios';

const Analytics = () => {
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    stuttered: 0,
    avgConfidence: 0
  });

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('/api/history');
      const data = response.data;
      setHistory(data);
      
      if (data.length > 0) {
        setStats({
          total: data.length,
          stuttered: data.filter(i => i.stutter_present).length,
          avgConfidence: (data.reduce((acc, curr) => acc + curr.confidence_score, 0) / data.length * 100).toFixed(1)
        });
      }
    } catch (err) {
      console.error("Fetch history error:", err);
    }
  };

  const trendData = history.slice().reverse().map((item, idx) => ({
    name: `Session ${idx + 1}`,
    score: (item.confidence_score * 100).toFixed(0)
  }));

  const typeData = [
    { name: 'Repetition', count: history.reduce((acc, curr) => acc + curr.breakdown.repetition, 0) },
    { name: 'Prolongation', count: history.reduce((acc, curr) => acc + curr.breakdown.prolongation, 0) },
    { name: 'Block', count: history.reduce((acc, curr) => acc + curr.breakdown.block, 0) },
  ];

  const COLORS = ['#38bdf8', '#818cf8', '#fb7185'];

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics <span className="text-primary-400">Insights</span></h2>
          <p className="text-slate-400 text-sm mt-1">Deep analysis of your speech patterns over time.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold hover:bg-slate-800 transition-all">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 rounded-xl text-xs font-semibold hover:bg-primary-500 transition-all">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-3xl">
          <div className="flex justify-between items-start">
            <div className="bg-primary-500/10 p-3 rounded-2xl">
              <Activity className="w-6 h-6 text-primary-400" />
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" /> 12%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Total Sessions</p>
            <h3 className="text-4xl font-bold mt-1">{stats.total}</h3>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-3xl">
          <div className="flex justify-between items-start">
            <div className="bg-rose-500/10 p-3 rounded-2xl">
              <TrendingUp className="w-6 h-6 text-rose-400" />
            </div>
            <div className="flex items-center gap-1 text-rose-400 text-xs font-bold bg-rose-500/10 px-2 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" /> 5%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Disfluency Detects</p>
            <h3 className="text-4xl font-bold mt-1">{stats.stuttered}</h3>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-3xl">
          <div className="flex justify-between items-start">
            <div className="bg-indigo-500/10 p-3 rounded-2xl">
              <BarChart3 className="w-6 h-6 text-indigo-400" />
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-full">
              <ArrowDownRight className="w-3 h-3" /> 2.1%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Avg Confidence</p>
            <h3 className="text-4xl font-bold mt-1">{stats.avgConfidence}%</h3>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Chart */}
        <div className="glass-card p-8 rounded-[2rem] border border-white/5 shadow-xl">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
             <Calendar className="w-5 h-5 text-primary-400" />
             Confidence Trends
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="score" stroke="#38bdf8" strokeWidth={3} dot={{ fill: '#38bdf8', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown Chart */}
        <div className="glass-card p-8 rounded-[2rem] border border-white/5 shadow-xl">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
             <BarChart3 className="w-5 h-5 text-indigo-400" />
             Disfluency Types Frequency
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
