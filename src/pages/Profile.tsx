import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  ShieldAlert,
  Phone,
  Globe,
  FileText,
  Clock,
  ExternalLink,
  Edit3,
  PartyPopper,
  Sparkles
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const handleIntegrationsTrigger = () => {
    showToast('Secure Webhook trigger registered with sandbox key', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl" id="profile-page-container">
      
      {/* 1. Cover Card with Avatar Overlay */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs">
        
        {/* Cover Background Gradient */}
        <div className="h-44 bg-gradient-to-r from-zinc-900 to-zinc-750 dark:from-zinc-950 dark:to-zinc-800 relative">
          <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 text-[10px] font-mono text-zinc-100 rounded-full border border-white/15 select-none">
            IP Access: Restricted
          </div>
        </div>

        {/* Profile Stats details Area */}
        <div className="p-6 pt-0 relative flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          
          {/* Avatar Details Offset Overlay */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 sm:-mt-12 sticky z-10">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
              alt={user?.name}
              referrerPolicy="no-referrer"
              className="w-28 h-28 rounded-2xl border-4 border-white dark:border-zinc-900 object-cover shadow-md bg-zinc-50"
            />
            <div className="pb-1">
              <span className="inline-flex px-2 py-0.5 text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-400 font-bold rounded-md font-mono border border-zinc-250/50 dark:border-zinc-700/60 mb-1">
                {user?.role || 'Console Administrator'}
              </span>
              <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">
                {user?.name}
              </h2>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 font-mono flex items-center gap-1 mt-0.5">
                <Mail className="w-3 h-3 text-zinc-350" />
                {user?.email}
              </p>
            </div>
          </div>

          {/* Edit Profile CTA Link */}
          <Link
            to="/settings"
            onClick={() => showToast('Switched to profile credentials modifier', 'info')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-bold rounded-xl transition-all shadow-sm cursor-pointer"
            id="profile-edit-settings-link"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </Link>

        </div>
      </div>

      {/* 2. Characteristics grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Bio description Column */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Left Block A: Brief Personal Biography statement */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5 mb-3.5">
              <FileText className="w-4 h-4 text-zinc-400 shrink-0" />
              Biography Context
            </h3>
            {user?.bio ? (
              <p className="text-xs text-zinc-650 dark:text-zinc-300 leading-relaxed font-medium">
                {user?.bio}
              </p>
            ) : (
              <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed italic">
                No description provided. Click "Edit Profile" to write a customized details bio presentation for this administrator user.
              </p>
            )}
          </div>

          {/* Left Block B: Contacts card list */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white mb-4">Contact Directories</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone value */}
              <div className="p-4 bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-500">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-zinc-455 font-bold uppercase tracking-wider block">Phone line</span>
                  <span className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-250 truncate block mt-0.5">
                    {user?.phone || 'Not configured'}
                  </span>
                </div>
              </div>

              {/* Website link */}
              <div className="p-4 bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 rounded-xl flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-500">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] text-zinc-455 font-bold uppercase tracking-wider block">Web Domain</span>
                  {user?.website ? (
                    <a
                      href={user?.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-blue-500 hover:underline inline-flex items-center gap-1 mt-0.5 truncate max-w-full"
                    >
                      <span className="truncate">{user?.website.replace('https://', '').replace('http://', '')}</span>
                      <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                    </a>
                  ) : (
                    <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 block mt-0.5">
                      Not configured
                    </span>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Status Column Details metadata */}
        <div className="md:col-span-1 space-y-6">
          
          {/* Card A: Account statuses */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white mb-3.5 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-zinc-400" />
              Security Clearances
            </h3>

            <div className="space-y-3 font-medium text-xs">
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-850">
                <span className="text-zinc-400">Security Clearance</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                  L3 Admin
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-850">
                <span className="text-zinc-400">Session ID</span>
                <span className="font-mono text-[10px] text-zinc-400 truncate max-w-[110px]">
                  #usr_{user?.id || 'jane'}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-850">
                <span className="text-zinc-400">Two-Factor Auth</span>
                <span className="text-zinc-400 font-mono">Inactive (Sandbox)</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-zinc-400">Created At</span>
                <span className="text-zinc-400 font-mono">2026-05-24</span>
              </div>
            </div>
          </div>

          {/* Card B: Workspace sandbox details */}
          <div className="bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800 rounded-2xl p-5 shadow-2xs">
            <h4 className="font-bold text-xs text-zinc-850 dark:text-zinc-200 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              Integrate APIs
            </h4>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 leading-normal mb-3.5">
              Connect private data pipelines directly with remote enterprise resources.
            </p>
            <button
              onClick={handleIntegrationsTrigger}
              className="w-full py-2 border border-zinc-200 dark:border-zinc-800 bg-white hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-[11px] font-bold text-zinc-800 dark:text-zinc-200 rounded-lg transition-all shadow-2xs cursor-pointer"
            >
              Generate OAuth API Token
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
