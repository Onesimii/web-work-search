/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Briefcase,
  Home as HomeIcon,
  Search as SearchIcon,
  ClipboardCheck,
  User as UserIcon,
  LogOut,
  X,
  CheckCircle2
} from 'lucide-react';
import { Job, Application, Profile, SearchFilters } from './types';
import { INITIAL_JOBS, INITIAL_PROFILE, INITIAL_APPLICATIONS } from './data';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { TrackingView } from './components/TrackingView';
import { ProfileView } from './components/ProfileView';
import { JobDetailView } from './components/JobDetailView';

export default function App() {
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE);
  const [applications, setApplications] = useState<Application[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(['job-1', 'tracker-job-4']);

  // Tabs states
  const [currentTab, setCurrentTab] = useState<'home' | 'search' | 'tracking' | 'profile'>('home');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  // Search filter options
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: 'IT & Разработка',
    salaryMin: 20000,
    salaryMax: 150000,
    types: ['Full-time'],
    levels: ['Junior']
  });

  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Populate applications list with safe dynamic dependency tracking
  useEffect(() => {
    setApplications(INITIAL_APPLICATIONS(INITIAL_JOBS));
  }, []);

  const showToast = (message: string) => {
    setNotificationMessage(message);
    setTimeout(() => {
      setNotificationMessage(null);
    }, 2500);
  };

  const handleSelectJob = (id: string) => {
    setSelectedJobId(id);
  };

  const handleToggleBookmark = (jobId: string) => {
    setSavedJobIds((prev) => {
      const exists = prev.includes(jobId);
      if (exists) {
        showToast('Вакансия удалена из избранного');
        return prev.filter((id) => id !== jobId);
      } else {
        showToast('Вакансия сохранена в избранное');
        return [...prev, jobId];
      }
    });
  };

  const handleNavigateToSearch = (queryParam?: string) => {
    setFilters((prev) => ({
      ...prev,
      query: queryParam || ''
    }));
    setCurrentTab('search');
    setSelectedJobId(null);
  };

  const handleSelectCategory = (categoryName: string) => {
    // Normalise
    const displayName = categoryName === 'IT' ? 'IT & Разработка' : categoryName;
    setFilters((prev) => ({
      ...prev,
      query: '',
      category: displayName.includes('IT') ? 'IT & Разработка' : displayName
    }));
    setCurrentTab('search');
    setSelectedJobId(null);
  };

  const handleApplyFilters = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  // Dynamic application appending simulation
  const handleApplyJob = (appliedJob: Job) => {
    // check if already applied
    if (applications.some(a => a.job.id === appliedJob.id)) {
      showToast('Вы уже подали заявку на эту вакансию');
      return;
    }

    const newApp: Application = {
      id: `app-${Date.now()}`,
      job: appliedJob,
      status: 'applied',
      progress: 10,
      dateUpdated: 'Только что',
      completed: false
    };

    setApplications((prev) => [newApp, ...prev]);
    showToast('Отклик успешно зарегистрирован! Рекрутер свяжется с вами.');
  };

  const handleUpdateProfile = (updatedProfile: Profile) => {
    setProfile(updatedProfile);
    showToast('Профиль успешно обновлен!');
  };

  const handleLogout = () => {
    showToast('Сессия завершена. До встречи на BishkekJobs PRO!');
    setTimeout(() => {
      window.location.reload();
    }, 1800);
  };

  const renderCurrentView = () => {
    if (selectedJobId) {
      const activeJob = jobs.find((j) => j.id === selectedJobId);
      if (activeJob) {
        return (
          <JobDetailView
            job={activeJob}
            savedJobIds={savedJobIds}
            applications={applications}
            onToggleBookmark={handleToggleBookmark}
            onBack={() => setSelectedJobId(null)}
            onApplyJob={handleApplyJob}
          />
        );
      }
    }

    switch (currentTab) {
      case 'home':
        return (
          <HomeView
            jobs={jobs}
            onSelectJob={handleSelectJob}
            onNavigateToSearch={handleNavigateToSearch}
            onSelectCategory={handleSelectCategory}
            savedJobIds={savedJobIds}
            userAvatar={profile.avatarUrl}
            onNavigateToProfile={() => setCurrentTab('profile')}
          />
        );
      case 'search':
        return (
          <SearchView
            jobs={jobs}
            initialFilters={filters}
            savedJobIds={savedJobIds}
            onToggleBookmark={handleToggleBookmark}
            onSelectJob={handleSelectJob}
            onApplyFilters={handleApplyFilters}
          />
        );
      case 'tracking':
        return (
          <TrackingView
            applications={applications}
            onSelectJob={handleSelectJob}
            onNavigateToTab={(tab) => {
              setCurrentTab(tab);
              setSelectedJobId(null);
            }}
          />
        );
      case 'profile':
        return (
          <ProfileView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] antialiased font-sans pb-24">
      {/* Dynamic Global Toast notification banner */}
      {notificationMessage && (
        <div className="fixed top-20 right-4 sm:right-6 bg-slate-900 border border-slate-800 text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-2xl shadow-2xl z-50 animate-slideIn flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notificationMessage}</span>
        </div>
      )}

      {/* Top Navigation sticky bar */}
      <header className="sticky top-0 z-20 flex justify-between items-center px-4 md:px-6 py-3.5 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div 
          onClick={() => {
            setCurrentTab('home');
            setSelectedJobId(null);
          }}
          className="flex items-center gap-2 cursor-pointer active:opacity-80 transition-opacity"
        >
          <div className="bg-[#0D9488] p-1.5 rounded-lg text-white shadow-sm flex items-center justify-center">
            <Briefcase className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center">
            <span>BishkekJobs</span>
            <span className="text-[#0D9488] ml-1 font-black">PRO</span>
          </h1>
        </div>

        <div 
          onClick={() => {
            setCurrentTab('profile');
            setSelectedJobId(null);
          }}
          className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shadow-sm active:scale-95 duration-150 transition-transform cursor-pointer hover:opacity-90"
        >
          <img 
            alt="User avatar pic" 
            src={profile.avatarUrl}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover" 
          />
        </div>
      </header>

      {/* Primary scroll layout */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {renderCurrentView()}
      </main>

      {/* Floating Bottom Navigator for tab context selection */}
      {!selectedJobId && (
        <nav className="fixed bottom-0 w-full z-45 flex justify-around items-center px-4 py-3 bg-white/95 backdrop-blur-md shadow-2xl border-t border-slate-200 rounded-t-2xl">
          <button
            onClick={() => {
              setCurrentTab('home');
              setSelectedJobId(null);
            }}
            className={`flex flex-col items-center justify-center gap-1.5 flex-1 py-1 transition-all rounded-xl ${
              currentTab === 'home'
                ? 'text-[#0D9488] font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <HomeIcon className="w-5 h-5 shrink-0" />
            <span className="text-[10px] font-bold tracking-wide uppercase">Главная</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab('search');
              setSelectedJobId(null);
            }}
            className={`flex flex-col items-center justify-center gap-1.5 flex-1 py-1 transition-all rounded-xl ${
              currentTab === 'search'
                ? 'text-[#0D9488] font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <SearchIcon className="w-5 h-5 shrink-0" />
            <span className="text-[10px] font-bold tracking-wide uppercase">Поиск</span>
          </button>

          <button
            onClick={() => {
              setCurrentTab('tracking');
              setSelectedJobId(null);
            }}
            className={`flex flex-col items-center justify-center gap-1.5 flex-1 py-1 transition-all rounded-xl relative ${
              currentTab === 'tracking'
                ? 'text-[#0D9488] font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <ClipboardCheck className="w-5 h-5 shrink-0" />
            <span className="text-[10px] font-bold tracking-wide uppercase">Отклики</span>
            {applications.some(a => !a.completed && a.status === 'interview') && (
              <span className="absolute top-1 right-8 w-2.5 h-2.5 bg-orange-500 rounded-full border border-white"></span>
            )}
          </button>

          <button
            onClick={() => {
              setCurrentTab('profile');
              setSelectedJobId(null);
            }}
            className={`flex flex-col items-center justify-center gap-1.5 flex-1 py-1 transition-all rounded-xl ${
              currentTab === 'profile'
                ? 'text-[#0D9488] font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <UserIcon className="w-5 h-5 shrink-0" />
            <span className="text-[10px] font-bold tracking-wide uppercase">Профиль</span>
          </button>
        </nav>
      )}
    </div>
  );
}

