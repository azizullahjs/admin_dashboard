import React from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Users,
  DollarSign,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  Activity,
  UserPlus,
  CreditCard,
  Settings,
  ShieldCheck,
  Eye,
  ArrowRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface Stat {
  title: string;
  value: string;
  change: string;
  isIncrease: boolean;
  timeframe: string;
  icon: any;
  color: string;
}

const DASHBOARD_CHARTS_DATA = [
  { name: 'Jan', revenue: 4000, visitors: 2400 },
  { name: 'Feb', revenue: 7500, visitors: 3600 },
  { name: 'Mar', revenue: 5000, visitors: 3000 },
  { name: 'Apr', revenue: 9000, visitors: 4500 },
  { name: 'May', revenue: 14800, visitors: 6200 },
  { name: 'Jun', revenue: 12100, visitors: 5500 },
  { name: 'Jul', revenue: 16500, visitors: 7800 },
  { name: 'Aug', revenue: 15400, visitors: 7200 },
  { name: 'Sep', revenue: 19800, visitors: 9100 },
];

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const handleAction = (msg: string) => {
    showToast(msg, 'info');
  };

  const statCards: Stat[] = [
    {
      title: 'Total Users',
      value: '12,482',
      change: '+12.3%',
      isIncrease: true,
      timeframe: 'vs last month',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Net Revenue',
      value: '$48,259.00',
      change: '+8.4%',
      isIncrease: true,
      timeframe: 'vs last month',
      icon: DollarSign,
      color: 'emerald'
    },
    {
      title: 'Fulfilled Orders',
      value: '2,845',
      change: '-1.8%',
      isIncrease: false,
      timeframe: 'vs last month',
      icon: ShoppingBag,
      color: 'indigo'
    },
    {
      title: 'Active Visitors',
      value: '94,220',
      change: '+22.5%',
      isIncrease: true,
      timeframe: 'vs last month',
      icon: Eye,
      color: 'amber'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'Sarah Jenkins',
      action: 'purchased Premium Enterprise Plan',
      email: 'sarah.j@acme.com',
      time: '2 minutes ago',
      amount: '+$499.00',
      type: 'revenue',
      icon: CreditCard,
      color: 'bg-emerald-500/10 text-emerald-500'
    },
    {
      id: 2,
      user: 'Marcus Sterling',
      action: 'created new API Access token',
      email: 'm.sterling@globex.io',
      time: '14 mins ago',
      amount: '',
      type: 'security',
      icon: ShieldCheck,
      color: 'bg-indigo-500/10 text-indigo-500'
    },
    {
      id: 3,
      user: 'Devon Carter',
      action: 'subscribed to Weekly Marketing newsletters',
      email: 'devon@carter-corp.io',
      time: '1 hour ago',
      amount: '',
      type: 'user',
      icon: UserPlus,
      color: 'bg-amber-500/10 text-amber-500'
    },
    {
      id: 4,
      user: 'Administrator Settings',
      action: 'updated notification system webhook configuration',
      email: 'admin@dashboard.com',
      time: '3 hours ago',
      amount: '',
      type: 'settings',
      icon: Settings,
      color: 'bg-zinc-500/10 text-zinc-500'
    }
  ];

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
      id="dashboard-page-container"
    >
      
      {/* 1. Header Greeting section */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-1.5">
            Console Overview <span className="text-xs bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-zinc-650 dark:text-zinc-400 font-mono rounded-md font-normal border border-zinc-200 dark:border-zinc-700">Live API</span>
          </h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            Welcome back, <span className="font-semibold text-zinc-700 dark:text-zinc-300">{user?.name}</span>. Here is the operational intelligence feed for today.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleAction('Exporting console report...')}
            className="flex items-center gap-2 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg transition-all cursor-pointer"
          >
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => handleAction('Re-indexing metrics indexes...')}
            className="flex items-center gap-2 px-3 py-1.5 bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold rounded-lg transition-all cursor-pointer shadow-sm"
          >
            <span>Sync Live</span>
          </button>
        </div>
      </motion.div>

      {/* 2. Stat Cards Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs relative overflow-hidden group hover:shadow-md transition-all"
              id={`stat-card-${stat.title.toLowerCase().replace(' ', '-')}`}
            >
              {/* Highlight bar hover effect */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                stat.color === 'blue' ? 'from-blue-550 to-indigo-500' :
                stat.color === 'emerald' ? 'from-emerald-500 to-teal-400' :
                stat.color === 'indigo' ? 'from-indigo-500 to-purple-500' :
                'from-amber-400 to-orange-400'
              }`} />
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">{stat.title}</span>
                <div className={`p-2 rounded-xl ${
                  stat.color === 'blue' ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-540' :
                  stat.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-540' :
                  stat.color === 'indigo' ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-540' :
                  'bg-amber-50 dark:bg-amber-950/20 text-amber-540'
                }`}>
                  <IconComponent className="w-4 h-4" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white">{stat.value}</h3>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className={`flex items-center gap-0.5 text-xs font-bold px-1.5 py-0.5 rounded ${
                    stat.isIncrease
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
                  }`}>
                    {stat.isIncrease ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {stat.change}
                  </span>
                  <span className="text-2xs text-zinc-400 dark:text-zinc-500">{stat.timeframe}</span>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* 3. Metrics visualization Chart Area */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart Card (Recharts Area Graph) */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-sm tracking-tight text-zinc-900 dark:text-white">Revenue Operations Trend</h3>
              <p className="text-2xs text-zinc-400 mt-0.5">Real-time aggregate monthly SaaS and contract billing pipelines</p>
            </div>
            <div className="flex gap-1.5 border border-zinc-200 dark:border-zinc-800 p-0.5 rounded-lg text-xs font-semibold bg-zinc-50 dark:bg-zinc-950">
              <button onClick={() => showToast('Switched to monthly view', 'info')} className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-zinc-900 shadow-xs cursor-pointer text-zinc-800 dark:text-zinc-150">Monthly</button>
              <button onClick={() => showToast('Switched to quarterly view', 'info')} className="px-2.5 py-1 text-[11px] font-medium rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer">Quarterly</button>
            </div>
          </div>

          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DASHBOARD_CHARTS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#18181b" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#18181b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#18181b" className="hidden dark:block" />
                <XAxis dataKey="name" stroke="#a1a1aa" fontSize={11} strokeWidth={0} />
                <YAxis stroke="#a1a1aa" fontSize={11} strokeWidth={0} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(4px)',
                    border: '1px solid #e4e4e7',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    color: '#18181b'
                  }}
                  itemStyle={{ fontSize: '12px', padding: '1px 0' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Operational Events / Activity Logs */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-sm tracking-tight text-zinc-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-zinc-500 animate-pulse" />
                Operational Event Log
              </h3>
              <p className="text-2xs text-zinc-400 mt-0.5">Real-time action indicators feed</p>
            </div>
            <button
              onClick={() => handleAction('Showing entire audit registry...')}
              className="text-2xs font-semibold text-zinc-500 dark:text-zinc-400 border-b border-zinc-250 dark:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-0.5 cursor-pointer"
            >
              <span>Audit Log</span>
              <ArrowRight className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {recentActivities.map((act) => {
              const ActionIcon = act.icon;
              return (
                <div key={act.id} className="flex gap-3 text-xs items-start" id={`activity-item-${act.id}`}>
                  <div className={`p-1.5 rounded-lg shrink-0 ${act.color}`}>
                    <ActionIcon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-zinc-800 dark:text-zinc-200">
                      <span className="font-bold text-zinc-950 dark:text-white">{act.user}</span>{' '}
                      <span className="text-zinc-500">{act.action}</span>
                    </p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] text-zinc-400 truncate font-mono">{act.email}</span>
                      <span className="text-[10px] text-zinc-400 shrink-0">{act.time}</span>
                    </div>
                  </div>
                  {act.amount && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0 font-mono self-center">
                      {act.amount}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </motion.div>

    </motion.div>
  );
};
