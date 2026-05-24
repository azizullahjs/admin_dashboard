import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'motion/react';
import { useToast } from '../context/ToastContext';
import { ApiUser } from '../types';
import {
  Search,
  Mail,
  Phone,
  Globe,
  CirclePlay,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw,
  Building2,
  MapPin,
  ExternalLink,
  Loader2
} from 'lucide-react';

export const Users: React.FC = () => {
  const { showToast } = useToast();
  
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5); // Show 5 per page (creates pagination for 10 mock users)
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState('All');

  // Fetch users using axios
  const fetchUsers = async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const response = await axios.get<ApiUser[]>('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data);
      if (quiet) {
        showToast('Users records updated successfully.', 'success');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      showToast('Error querying Users registry from remote API.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users by search and company
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.website.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCompanyFilter === 'All') {
      return matchesSearch;
    }
    return matchesSearch && u.company.name.includes(selectedCompanyFilter);
  });

  // Pagination calculations
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  // Extract company list for filtering dropdown
  const companies = ['All', ...Array.from(new Set(users.map((u) => u.company.name.split(' ')[0])))];

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const notifyUserQuery = (name: string) => {
    showToast(`Detail log generated for customer ID record - ${name}`, 'info');
  };

  return (
    <div className="space-y-6" id="users-page-container">
      
      {/* 1. Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            User Registry
            <span className="text-xs bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-zinc-500 rounded-lg font-mono font-medium border border-zinc-200 dark:border-zinc-700">
              {filteredUsers.length} total
            </span>
          </h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            Query and inspect global accounts fetched securely via external REST channels
          </p>
        </div>
        
        {/* Actions panel */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          {/* Refresh Database */}
          <button
            onClick={() => fetchUsers(true)}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-2 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 cursor-pointer disabled:opacity-50 transition-colors"
            title="Reload registry records"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Reload Registry</span>
          </button>
        </div>
      </div>

      {/* 2. Search & Filtering section */}
      <div className="flex flex-col sm:flex-row gap-3 bg-zinc-100/40 dark:bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60">
        
        {/* Search input field */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset to page 1 on query entry
            }}
            placeholder="Filter records by name, email or web address..."
            className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs px-10 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-zinc-400 dark:focus:border-zinc-700 transition-all text-zinc-850 dark:text-zinc-100"
            id="user-search-input"
          />
        </div>

        {/* Company Dropdown Selection */}
        <div className="relative shrink-0 flex items-center gap-2">
          <Filter className="w-4 h-4 text-zinc-400 hidden pointer-events-none md:block" />
          <select
            value={selectedCompanyFilter}
            onChange={(e) => {
              setSelectedCompanyFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-zinc-400 transition-all pr-8 appearance-none cursor-pointer font-medium"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2371717a\' stroke-width=\'2.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center'
            }}
            id="company-filter-dropdown"
          >
            <option value="All">All Companies</option>
            {companies.filter(c => c !== 'All').map((comp) => (
              <option key={comp} value={comp}>
                {comp}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* 3. Table UI list */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs">
        
        {loading ? (
          /* High quality loading Skeleton */
          <div className="p-12 flex flex-col items-center justify-center min-h-[300px]" id="users-spinner">
            <Loader2 className="w-10 h-10 text-zinc-400 dark:text-zinc-600 animate-spin mb-4" />
            <p className="text-sm font-semibold text-zinc-500 animate-pulse">Syncing User Registry via REST Channel...</p>
          </div>
        ) : currentUsers.length === 0 ? (
          /* Empty Search results state view */
          <div className="p-16 text-center text-zinc-500" id="users-empty">
            <Search className="w-12 h-12 mx-auto text-zinc-300 dark:text-zinc-700 mb-3" />
            <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">No matching registry logs found</h4>
            <p className="text-xs text-zinc-400 max-w-xs mx-auto mt-1 leading-normal">
              Try adjusting your lookup keywords, or clear filters to view all entries.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCompanyFilter('All');
              }}
              className="mt-4 px-3.5 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-lg text-xs font-semibold cursor-pointer"
            >
              Clear Search filters
            </button>
          </div>
        ) : (
          /* Table Layout container */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-zinc-50/70 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 select-none">
                  <th className="p-4 font-bold text-xs uppercase tracking-wider text-zinc-455 dark:text-zinc-400">Account details</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-wider text-zinc-455 dark:text-zinc-400">Email Address</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-wider text-zinc-455 dark:text-zinc-400">Phone Connection</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-wider text-zinc-455 dark:text-zinc-400">Company affiliation</th>
                  <th className="p-4 font-bold text-xs uppercase tracking-wider text-zinc-455 dark:text-zinc-400">Web Portal URL</th>
                  <th className="p-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-250/50 dark:divide-zinc-800/40">
                {currentUsers.map((item) => {
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/45 group transition-colors"
                      id={`user-tr-${item.id}`}
                    >
                      {/* Name Details */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-zinc-950 dark:bg-zinc-55 flex items-center justify-center font-bold text-sm text-white dark:text-zinc-900 shrink-0 select-none">
                            {item.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-zinc-900 dark:text-white truncate text-[13.5px]">{item.name}</h4>
                            <p className="text-2xs font-mono text-zinc-400 truncate flex items-center gap-0.5 mt-0.5">
                              <MapPin className="w-3 h-3 text-zinc-350 shrink-0" />
                              {item.address.city}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email block */}
                      <td className="p-4">
                        <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                          <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          <span className="truncate">{item.email}</span>
                        </div>
                      </td>

                      {/* Phone block */}
                      <td className="p-4 text-xs font-mono text-zinc-650 dark:text-zinc-300">
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          <span>{item.phone}</span>
                        </div>
                      </td>

                      {/* Company block */}
                      <td className="p-4 text-xs">
                        <div className="flex flex-col">
                          <span className="font-bold text-zinc-850 dark:text-zinc-200 flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            {item.company.name}
                          </span>
                          <span className="text-2xs text-zinc-400 truncate italic mt-0.5 max-w-[150px]">
                            &ldquo;{item.company.catchPhrase}&rdquo;
                          </span>
                        </div>
                      </td>

                      {/* Website/Globe */}
                      <td className="p-4">
                        <a
                          href={`https://${item.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-550 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:underline transition-colors cursor-pointer group/link"
                        >
                          <Globe className="w-3.5 h-3.5 text-zinc-400 shrink-0 group-hover/link:text-zinc-600" />
                          <span>{item.website}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-zinc-400 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                        </a>
                      </td>

                      {/* Inspect actions CTA */}
                      <td className="p-4 text-right">
                        <button
                          onClick={() => notifyUserQuery(item.name)}
                          className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
                        >
                          <CirclePlay className="w-4 h-4 text-zinc-400" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* 4. Pagination panel */}
        {!loading && filteredUsers.length > 0 && (
          <div className="p-4 bg-zinc-50/50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 select-none">
            <span className="text-xs text-zinc-400">
              Showing <span className="font-bold text-zinc-750 dark:text-zinc-300">{indexOfFirstUser + 1}</span> to{' '}
              <span className="font-bold text-zinc-750 dark:text-zinc-300">
                {Math.min(indexOfLastUser, filteredUsers.length)}
              </span>{' '}
              of <span className="font-bold text-zinc-750 dark:text-zinc-300">{filteredUsers.length}</span> user records
            </span>
            <div className="flex gap-1.5">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-950 text-zinc-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {/* Individual numbered controls */}
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => handlePageChange(idx + 1)}
                  className={`px-3 py-1 font-mono rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                    currentPage === idx + 1
                      ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950'
                      : 'border border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-950 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-155'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-950 text-zinc-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
