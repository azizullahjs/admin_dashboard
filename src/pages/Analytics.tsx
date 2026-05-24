import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useToast } from '../context/ToastContext';
import {
  TrendingUp,
  LineChart as LineChartIcon,
  BarChart3,
  PieChart as PieChartIcon,
  HelpCircle,
  Clock,
  Zap,
  CheckCircle2,
  CalendarDays
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Mock datasets for rich analytics
const REVENUE_RETENTION_DATA = [
  { month: 'Q1', existing: 4300, expansion: 1200, churn: 400 },
  { month: 'Q2', existing: 5900, expansion: 2100, churn: 600 },
  { month: 'Q3', existing: 8400, expansion: 3500, churn: 750 },
  { month: 'Q4', existing: 11000, expansion: 5200, churn: 900 },
];

const SIGN_UPS_TREND_DATA = [
  { day: 'Mon', signups: 120, conversions: 80 },
  { day: 'Tue', signups: 154, conversions: 110 },
  { day: 'Wed', signups: 224, conversions: 145 },
  { day: 'Thu', signups: 189, conversions: 130 },
  { day: 'Fri', signups: 240, conversions: 204 },
  { day: 'Sat', signups: 175, conversions: 90 },
  { day: 'Sun', signups: 190, conversions: 115 },
];

const CUSTOMER_SEGMENTS_DATA = [
  { name: 'Self-Service Enterprise', value: 4500, color: '#3b82f6' }, // Blue
  { name: 'Direct Sales', value: 2900, color: '#10b981' }, // Emerald
  { name: 'Strategic Partnerships', value: 1800, color: '#6366f1' }, // Indigo
  { name: 'Affiliate Referrals', value: 1200, color: '#f59e0b' }, // Amber
];

export const Analytics: React.FC = () => {
  const { showToast } = useToast();
  const [activeDateRange, setActiveDateRange] = useState('7D');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } }
  };

  const selectRange = (range: string) => {
    setActiveDateRange(range);
    showToast(`Updated analytics viewport data for the last ${range}`, 'success');
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
      id="analytics-page-container"
    >
      
      {/* 1. Header with Controls */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            Insight &amp; Intelligence Hub
            <span className="text-xs bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-mono font-medium border border-emerald-200 dark:border-emerald-800/40 rounded px-1.5 py-0.5">
              Optimized
            </span>
          </h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            Examine deep behavioral usage metrics, expansion billing trends and acquisition demographics
          </p>
        </div>

        {/* Date scope control selectors */}
        <div className="flex gap-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-0.5 rounded-lg text-xs font-semibold select-none">
          {['24H', '7D', '30D', '12M'].map((range) => (
            <button
              key={range}
              onClick={() => selectRange(range)}
              className={`px-3 py-1 rounded-md text-[11px] font-bold cursor-pointer transition-all ${
                activeDateRange === range
                  ? 'bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </motion.div>

      {/* 2. Top level Micro Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-zinc-50/50 dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-805 rounded-xl p-4 flex gap-4">
          <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200/50 dark:border-zinc-800 shadow-2xs self-center">
            <Clock className="w-4 h-4 text-blue-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Avg. Session Time</p>
            <h3 className="text-lg font-black mt-1 text-zinc-900 dark:text-white">14m 22s</h3>
            <span className="text-[10px] text-emerald-500 font-medium">+1.4s since Q3</span>
          </div>
        </div>
        <div className="bg-zinc-50/50 dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-805 rounded-xl p-4 flex gap-4">
          <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200/50 dark:border-zinc-800 shadow-2xs self-center">
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">API Latency rate</p>
            <h3 className="text-lg font-black mt-1 text-zinc-900 dark:text-white">42ms</h3>
            <span className="text-[10px] text-emerald-500 font-medium">-4ms latency delta</span>
          </div>
        </div>
        <div className="bg-zinc-50/50 dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-805 rounded-xl p-4 flex gap-4">
          <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200/50 dark:border-zinc-800 shadow-2xs self-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Core SLA reliability</p>
            <h3 className="text-lg font-black mt-1 text-zinc-900 dark:text-white">99.98%</h3>
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">Service online</span>
          </div>
        </div>
      </motion.div>

      {/* 3. Charts Section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart A: Line Chart (Acquisition Sign-ups) */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4 select-none">
            <div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                <LineChartIcon className="w-4 h-4 text-blue-500" />
                Signups &amp; Conversions
              </h3>
              <p className="text-2xs text-zinc-400 mt-0.5">Registration vs success conversions daily feed</p>
            </div>
            <HelpCircle
              className="w-4 h-4 text-zinc-300 dark:text-zinc-650 cursor-pointer hover:text-zinc-455 transition-colors"
              onClick={() => showToast('Reflects incoming user traffic turning into real accounts.', 'info')}
            />
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SIGN_UPS_TREND_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#18181b" className="hidden dark:block" />
                <XAxis dataKey="day" stroke="#a1a1aa" fontSize={11} strokeWidth={0} />
                <YAxis stroke="#a1a1aa" fontSize={11} strokeWidth={0} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(3px)',
                    border: '1px solid #e4e4e7',
                    borderRadius: '12px',
                    color: '#18181b',
                    fontSize: '11px'
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11.5px', paddingTop: '10px' }} />
                <Line type="monotone" name="Web Registrations" dataKey="signups" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 2.5 }} activeDot={{ r: 5 }} />
                <Line type="monotone" name="Conversions" dataKey="conversions" stroke="#10b981" strokeWidth={2.5} dot={{ r: 2.5 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart B: Bar Chart (Expansion Retentions) */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4 select-none">
            <div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-indigo-500" />
                Quarterly Net Revenue expansion
              </h3>
              <p className="text-2xs text-zinc-400 mt-0.5">Compares baseline accounts contract expansion and churn</p>
            </div>
            <HelpCircle
              className="w-4 h-4 text-zinc-300 dark:text-zinc-650 cursor-pointer hover:text-zinc-455 transition-colors"
              onClick={() => showToast('This reports MRR additions from renewals vs losses.', 'info')}
            />
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_RETENTION_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#18181b" className="hidden dark:block" />
                <XAxis dataKey="month" stroke="#a1a1aa" fontSize={11} strokeWidth={0} />
                <YAxis stroke="#a1a1aa" fontSize={11} strokeWidth={0} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(3px)',
                    border: '1px solid #e4e4e7',
                    borderRadius: '12px',
                    color: '#18181b',
                    fontSize: '11px'
                  }}
                />
                <Legend iconType="square" wrapperStyle={{ fontSize: '11.5px', paddingTop: '10px' }} />
                <Bar name="Loyal Account Baseline" dataKey="existing" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar name="Upsells &amp; Upgrades" dataKey="expansion" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar name="Contract Attrition" dataKey="churn" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart C: Pie Chart (Acquisition Channels) */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-6 select-none">
            <div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                <PieChartIcon className="w-4 h-4 text-emerald-500" />
                Acquisition Demographic Breakdown
              </h3>
              <p className="text-2xs text-zinc-400 mt-0.5">SaaS income channel distributions</p>
            </div>
            <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
              <CalendarDays className="w-3.5 h-3.5" />
              Annual aggregate
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Pie rendering screen */}
            <div className="h-56 flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.92)',
                      border: '1px solid #e4e4e7',
                      borderRadius: '10px',
                      color: '#18181b',
                      fontSize: '11.5px'
                    }}
                  />
                  <Pie
                    data={CUSTOMER_SEGMENTS_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {CUSTOMER_SEGMENTS_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Custom Legend detailing individual slices */}
            <div className="space-y-3">
              {CUSTOMER_SEGMENTS_DATA.map((item, idx) => {
                const total = CUSTOMER_SEGMENTS_DATA.reduce((sum, current) => sum + current.value, 0);
                const percent = ((item.value / total) * 100).toFixed(1);
                return (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-200/45 dark:border-zinc-850 rounded-xl">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate pr-2">
                        {item.name}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold font-mono text-zinc-900 dark:text-white block px-0.5">
                        ${item.value.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-medium">
                        {percent}% segment
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </motion.div>

    </motion.div>
  );
};
