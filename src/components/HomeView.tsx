/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search as SearchIcon, 
  MapPin, 
  ChevronRight, 
  Code, 
  DollarSign, 
  Megaphone, 
  Palette, 
  HeartHandshake,
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { Job } from '../types';

interface HomeViewProps {
  jobs: Job[];
  onSelectJob: (id: string) => void;
  onNavigateToSearch: (query?: string) => void;
  onSelectCategory: (category: string) => void;
  savedJobIds: string[];
  userAvatar: string;
  onNavigateToProfile: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  jobs,
  onSelectJob,
  onNavigateToSearch,
  onSelectCategory,
  userAvatar,
  onNavigateToProfile
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cityInput, setCityInput] = useState('');

  // We filter recommended jobs (e.g. Senior/Middle level high-salary ones)
  const recommendedJobs = jobs.filter(
    (job) => job.id === 'job-1' || job.id === 'job-2' || job.id === 'job-3'
  );

  // Recent jobs
  const recentJobs = jobs.filter(
    (job) => job.id === 'job-5' || job.id === 'job-6' || job.id === 'job-7'
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigateToSearch(searchQuery);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'IT':
        return <Code className="w-6 h-6" />;
      case 'Sales':
        return <DollarSign className="w-6 h-6" />;
      case 'Marketing':
        return <Megaphone className="w-6 h-6" />;
      case 'Design':
        return <Palette className="w-6 h-6" />;
      default:
        return <HeartHandshake className="w-6 h-6" />;
    }
  };

  const getRecentIcon = (jobTitle: string) => {
    const titleLower = jobTitle.toLowerCase();
    if (titleLower.includes('python') || titleLower.includes('dev') || titleLower.includes('qa')) {
      return <Code className="text-[#0D9488]" />;
    }
    if (titleLower.includes('магазин') || titleLower.includes('администратор') || titleLower.includes('продаж')) {
      return <DollarSign className="text-[#0D9488]" />;
    }
    return <HeartHandshake className="text-[#0D9488]" />;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Search Header */}
      <section className="relative">
        <form 
          onSubmit={handleSearchSubmit}
          className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col md:flex-row gap-3 items-center"
        >
          <div className="relative w-full flex-1">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-[#0D9488] text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all"
              placeholder="Должность, компания или навыки"
            />
          </div>
          <div className="relative w-full md:w-64">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-[#0D9488] text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all"
              placeholder="Бишкек"
            />
          </div>
          <button 
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-[#0D9488] text-white font-medium rounded-xl hover:bg-[#0b7e74] transition-colors active:scale-95 duration-150 shadow-sm whitespace-nowrap"
          >
            Найти
          </button>
        </form>
      </section>

      {/* Categories Horizontal Slider */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Категории
          </h2>
          <button 
            type="button"
            onClick={() => onNavigateToSearch()}
            className="text-[#0D9488] hover:text-[#0b7e74] font-semibold text-sm flex items-center gap-1 active:scale-95 transition-transform"
          >
            Все категории <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 scrollbar-none pb-2 -mx-1 px-1">
          {[
            { key: 'IT', label: 'IT / Dev' },
            { key: 'Sales', label: 'Продажи' },
            { key: 'Marketing', label: 'Маркетинг' },
            { key: 'Design', label: 'Дизайн' },
            { key: 'Service', label: 'Сервис' }
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => onSelectCategory(cat.key)}
              className="flex-none flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-100 group-hover:bg-[#0D9488] group-hover:text-white group-hover:scale-105 transition-all duration-300 flex items-center justify-center text-slate-600 shadow-sm border border-slate-200">
                {getCategoryIcon(cat.key)}
              </div>
              <span className="text-xs font-semibold text-slate-700 group-hover:text-[#0D9488] transition-colors">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Recommended Jobs Bento */}
      <section>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4 flex items-center gap-2">
          Рекомендуем вам
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => onSelectJob(job.id)}
              className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#0D9488] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  {job.companyLogoUrl ? (
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center overflow-hidden border border-slate-100 shadow-sm p-1">
                      <img
                        alt={job.companyName}
                        src={job.companyLogoUrl}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className={`w-12 h-12 rounded-xl ${job.logoBg} font-bold text-base flex items-center justify-center shadow-sm`}>
                      {job.companyInitials}
                    </div>
                  )}
                  
                  <span className="bg-teal-50 text-[#0d6e65] px-3 py-1 rounded-full text-xs font-semibold border border-teal-100">
                    {job.jobType === 'Remote' ? 'Удаленно' : job.jobType}
                  </span>
                </div>
                
                <h3 className="font-bold text-lg text-slate-900 leading-tight group-hover:text-[#0D9488] transition-colors">
                  {job.title}
                </h3>
                <p className="text-slate-500 text-sm mt-1 font-medium">
                  {job.companyName}
                </p>
              </div>
              
              <div className="mt-6 flex justify-between items-end">
                <div>
                  <p className="font-bold text-[#0D9488] text-base leading-none">
                    {job.salaryText}
                  </p>
                  <p className="text-slate-400 text-xs font-semibold flex items-center gap-1 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Подробнее"
                  className="bg-slate-900 hover:bg-[#0D9488] text-white p-2.5 rounded-xl active:scale-95 transition-all duration-150 flex items-center justify-center shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Jobs List */}
      <section className="pb-6">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-4 flex items-center gap-2">
          Последние вакансии
        </h2>
        <div className="space-y-3">
          {recentJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => onSelectJob(job.id)}
              className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-4 hover:bg-slate-50 active:scale-[0.99] hover:border-slate-300 transition-all cursor-pointer shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50/50 flex items-center justify-center border border-slate-200">
                {getRecentIcon(job.title)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-base truncate">
                  {job.title}
                </h4>
                <p className="text-xs text-slate-400 font-semibold mt-1">
                  {job.companyName} &bull; {job.datePosted}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-slate-900 text-sm">
                  {job.salaryText}
                </p>
                <p className="text-xs text-[#0D9488] font-bold mt-1">
                  {job.jobType}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
