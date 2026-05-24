import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Users,
  LineChart,
  Settings,
  CircleUser,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  Search,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const DashboardLayout: React.FC = () => {
  const { user, logout, theme, toggleTheme, supabaseActive } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Users', path: '/users', icon: Users },
    { name: 'Analytics', path: '/analytics', icon: LineChart },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Profile', path: '/profile', icon: CircleUser },
  ];

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/login');
  };

  const getPageTitle = () => {
    const current = menuItems.find(item => item.path === location.pathname);
    return current ? current.name : 'Console';
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-250 flex">
      
      {/* 1. Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shrink-0 sticky top-0 h-screen" id="desktop-sidebar">
        {/* Brand Header */}
        <div className="h-16 flex items-center gap-2.5 px-6 border-b border-zinc-200 dark:border-zinc-800 select-none">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center text-white dark:text-zinc-950 font-bold text-lg shadow-sm">
            Δ
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight text-zinc-950 dark:text-white flex items-center gap-1.5">
              Acme Corp
              <span className="inline-flex px-1.5 py-0.5 text-[10px] bg-zinc-100 dark:bg-zinc-800 border border-zinc-250 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 font-medium rounded">
                v1.0
              </span>
            </h1>
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium flex items-center gap-1.5">
              <span>Enterprise Admin Console</span>
              <span 
                className={`w-1.5 h-1.5 rounded-full inline-block transition-all duration-300 ${
                  supabaseActive 
                    ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' 
                    : 'bg-zinc-350 dark:bg-zinc-700'
                }`} 
                title={supabaseActive ? 'Live Supabase Connection Synced' : 'Offline Sandbox Database'} 
              />
            </p>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 dark:text-white bg-zinc-100 dark:bg-zinc-800'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900/60'
                }`}
                id={`sidebar-link-${item.name.toLowerCase()}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute left-0 w-1 h-5 bg-zinc-900 dark:bg-zinc-100 rounded-r-md"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400 group-hover:text-zinc-500 dark:group-hover:text-zinc-300'
                }`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer info & Logout */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/55 dark:bg-zinc-900/30">
          <div className="flex items-center gap-3 mb-4 px-2">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
              alt={user?.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 object-cover bg-zinc-100"
            />
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold truncate text-zinc-900 dark:text-zinc-100">{user?.name}</h2>
              <p className="text-xs truncate text-zinc-400 dark:text-zinc-500 font-mono">{user?.role || 'Admin'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-300 rounded-lg transition-all group cursor-pointer"
            id="logout-button-desktop"
          >
            <LogOut className="w-4 h-4 text-zinc-400 group-hover:text-rose-500 transition-colors" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* 2. Mobile Sidebar Slide-out Drawer */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex" id="mobile-sidebar-drawer">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Drawer Content */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative flex flex-col w-72 max-w-full border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 h-full p-6"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 select-none">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center text-white dark:text-zinc-950 font-bold text-lg shadow-xs">
                    Δ
                  </div>
                  <div>
                    <h1 className="font-bold text-sm tracking-tight text-zinc-950 dark:text-white">Acme Corp</h1>
                    <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium flex items-center gap-1.5">
                      <span>Enterprise Admin Console</span>
                      <span 
                        className={`w-1.5 h-1.5 rounded-full inline-block ${
                          supabaseActive 
                            ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' 
                            : 'bg-zinc-350 dark:bg-zinc-700'
                        }`} 
                        title={supabaseActive ? 'Live Supabase Connection Synced' : 'Offline Sandbox Database'} 
                      />
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  id="mobile-close-sidebar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Menu */}
              <nav className="flex-1 space-y-1">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'text-zinc-950 dark:text-white bg-zinc-100 dark:bg-zinc-800 font-semibold shadow-xs'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:hover:text-zinc-100 dark:hover:bg-zinc-800/60'
                      }`}
                      id={`sidebar-link-mobile-${item.name.toLowerCase()}`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400'}`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Account profile footer */}
              <div className="mt-auto border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="flex items-center gap-3 mb-5">
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
                    alt={user?.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 object-cover bg-zinc-100"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{user?.name}</h2>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">{user?.role || 'Admin'}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-rose-600 dark:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
                  id="logout-button-mobile"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Main content viewport section */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header/Navbar */}
        <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 z-40 shadow-xs" id="top-navbar">
          {/* Mobile hamburger menu & Page Title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              id="mobile-menu-trigger"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h2 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 dark:text-white shrink-0">
              {getPageTitle()}
            </h2>
          </div>

          {/* Quick search input (Dumb display component for layout aesthetics) */}
          <div className="hidden sm:flex relative max-w-xs w-full">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search resource or metric..."
              className="w-full bg-zinc-50 hover:bg-zinc-100 focus:bg-white dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:focus:bg-zinc-950 border border-zinc-200 focus:border-zinc-300 dark:border-zinc-800 dark:focus:border-zinc-700 text-xs px-9 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-zinc-400 transition-all text-zinc-700 dark:text-zinc-300"
              readOnly
              onClick={() => showToast('Search keyboard shortcut or focus activated', 'info')}
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] font-mono border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-1 rounded text-zinc-400 select-none">
              ⌘K
            </span>
          </div>

          {/* Right Header Controls Action panel */}
          <div className="flex items-center gap-2.5">
            
            {/* Dark & Light Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              aria-label="Toggle visual layout color palette"
              id="theme-toggler"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-400 animate-spin-slow" /> : <Moon className="w-4.5 h-4.5 text-zinc-500" />}
            </button>

            {/* Notifications panel toggle */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  setIsProfileDropdownOpen(false);
                }}
                className="relative p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                id="notifications-bell"
              >
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                <Bell className="w-4.5 h-4.5" />
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 p-4"
                      id="notifications-panel"
                    >
                      <div className="flex items-center justify-between mb-3 border-b border-zinc-100 dark:border-zinc-800 pb-2">
                        <span className="font-semibold text-xs tracking-tight">Recent System Alerts</span>
                        <span className="text-[10px] text-zinc-400 font-mono">2 Unread</span>
                      </div>
                      <div className="space-y-2.5">
                        <div className="p-2 bg-blue-50/50 dark:bg-blue-950/20 border-l-2 border-blue-500 rounded-r-lg">
                          <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">System Backup Successful</p>
                          <p className="text-[10px] text-zinc-400">Database shadow archives cloned at 02:00 UTC</p>
                        </div>
                        <div className="p-2 bg-emerald-50/50 dark:bg-emerald-950/20 border-l-2 border-emerald-500 rounded-r-lg">
                          <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">Revenue spike (+12%)</p>
                          <p className="text-[10px] text-zinc-400">Quarter subscription milestones exceeded forecast.</p>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileDropdownOpen(!isProfileDropdownOpen);
                  setIsNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-full transition-all cursor-pointer bg-zinc-50 dark:bg-zinc-900/40"
                id="profile-dropdown-trigger"
              >
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
                  alt={user?.name}
                  referrerPolicy="no-referrer"
                  className="w-7.5 h-7.5 rounded-full object-cover"
                />
              </button>

              <AnimatePresence>
                {isProfileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 p-1.5"
                    >
                      <div className="px-3 py-2.5 border-b border-zinc-100 dark:border-zinc-800 mb-1.5">
                        <p className="text-xs text-zinc-400 font-medium">Signed in as</p>
                        <p className="text-sm font-semibold truncate text-zinc-900 dark:text-white">{user?.name}</p>
                        <p className="text-xs font-mono text-zinc-400 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer"
                      >
                        <CircleUser className="w-4 h-4 text-zinc-400" />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer"
                      >
                        <Settings className="w-4 h-4 text-zinc-400" />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/25 rounded-lg cursor-pointer transition-colors border-t border-zinc-100 dark:border-zinc-800 mt-1.5 pt-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

          </div>
        </header>

        {/* Dynamic Nested child route element view container screen */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
};
