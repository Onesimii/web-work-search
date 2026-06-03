/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search as SearchIcon, 
  MapPin, 
  Bookmark, 
  Briefcase, 
  Sparkles, 
  SlidersHorizontal,
  DollarSign,
  History,
  X,
  Layers,
  CheckCircle
} from 'lucide-react';
import { Job, SearchFilters } from '../types';

interface SearchViewProps {
  jobs: Job[];
  initialFilters: SearchFilters;
  savedJobIds: string[];
  onToggleBookmark: (jobId: string) => void;
  onSelectJob: (id: string) => void;
  onApplyFilters: (filters: SearchFilters) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  jobs,
  initialFilters,
  savedJobIds,
  onToggleBookmark,
  onSelectJob,
  onApplyFilters
}) => {
  const [query, setQuery] = useState(initialFilters.query);
  const [category, setCategory] = useState(initialFilters.category || 'IT & Разработка');
  const [salaryMin, setSalaryMin] = useState(initialFilters.salaryMin || 20000);
  const [salaryMax, setSalaryMax] = useState(initialFilters.salaryMax || 150000);
  
  // Job type arrays
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialFilters.types || ['Full-time']);
  // Levels arrays
  const [selectedLevels, setSelectedLevels] = useState<string[]>(initialFilters.levels || ['Junior']);

  // Recent queries list
  const [recentQueries, setRecentQueries] = useState<string[]>([
    'Python Developer Junior',
    'Project Manager'
  ]);

  // Handle Search Result matching
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

  useEffect(() => {
    // When initial value updates (e.g. from Home category click or query preset), update local state
    setQuery(initialFilters.query);
    if (initialFilters.category) {
      setCategory(initialFilters.category);
    }
    if (initialFilters.types && initialFilters.types.length > 0) {
      setSelectedTypes(initialFilters.types);
    }
    if (initialFilters.levels && initialFilters.levels.length > 0) {
      setSelectedLevels(initialFilters.levels);
    }
  }, [initialFilters]);

  // Run initial mapping
  const runFilterJobs = () => {
    const results = jobs.filter((job) => {
      // 1. Text Query
      const matchesQuery = query === '' || 
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.companyName.toLowerCase().includes(query.toLowerCase()) ||
        job.requirements.some(req => req.toLowerCase().includes(query.toLowerCase()));

      // 2. Category Matching
      // Normalize values: standard categories are "IT", "Sales", "Marketing", "Design", "Service"
      let categoryKey = 'IT';
      if (category.includes('Маркетинг')) categoryKey = 'Marketing';
      else if (category.includes('Продажи')) categoryKey = 'Sales';
      else if (category.includes('Дизайн')) categoryKey = 'Design';
      else if (category.includes('Сервис')) categoryKey = 'Service';
      else if (category.includes('IT')) categoryKey = 'IT';

      const matchesCategory = category === 'Все' || job.category === categoryKey;

      // 3. Salary matching: (salaryMin to salaryMax)
      const matchesSalaryMin = job.salaryMin >= salaryMin || job.salaryMax >= salaryMin;

      // 4. Job type match (Full-time, Part-time, Remote, Сменный/Project)
      // Normalize some variations
      const matchesType = selectedTypes.length === 0 || selectedTypes.some(type => {
        if (type.toLowerCase() === 'remote' && job.jobType === 'Remote') return true;
        if (type.toLowerCase() === 'full-time' && job.jobType === 'Full-time') return true;
        if (type.toLowerCase() === 'part-time' && job.jobType === 'Part-time') return true;
        if (type.toLowerCase() === 'internship' && job.level === 'Entry') return true;
        return job.jobType.toLowerCase().includes(type.toLowerCase());
      });

      // 5. Level match
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.some(lvl => {
        return job.level.toLowerCase() === lvl.toLowerCase();
      });

      return matchesQuery && matchesCategory && matchesSalaryMin && matchesType && matchesLevel;
    });

    setFilteredJobs(results);
  };

  useEffect(() => {
    runFilterJobs();
  }, [query, category, salaryMin, salaryMax, selectedTypes, selectedLevels]);

  const handleApplyClick = () => {
    onApplyFilters({
      query,
      category,
      salaryMin,
      salaryMax,
      types: selectedTypes,
      levels: selectedLevels
    });
    runFilterJobs();
    if (query && !recentQueries.includes(query)) {
      setRecentQueries(prev => [query, ...prev.slice(0, 4)]);
    }
  };

  const toggleType = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleLevel = (lvl: string) => {
    setSelectedLevels(prev => 
      prev.includes(lvl) ? prev.filter(l => l !== lvl) : [...prev, lvl]
    );
  };

  const removeRecentQuery = (itemToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentQueries(prev => prev.filter(item => item !== itemToRemove));
  };

  const selectSuggestedQuery = (item: string) => {
    setQuery(item);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Search Bar Input */}
      <section className="relative">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 flex items-center gap-2">
          <SearchIcon className="text-slate-400 ml-3 w-5 h-5 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none text-slate-800 text-sm py-2.5 px-1 outline-none placeholder:text-slate-400 focus:ring-0"
            placeholder="Должность, навыки или компания"
          />
          {query && (
            <button 
              type="button"
              onClick={() => setQuery('')}
              className="p-1 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Advanced Filter Box */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
        {/* Category Select */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 tracking-wider flex items-center gap-2 uppercase">
            <Layers className="w-4 h-4 text-slate-400" />
            Категория
          </label>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 border-0 rounded-xl p-3.5 text-sm text-slate-700 font-semibold focus:ring-2 focus:ring-[#0D9488]/20 outline-none appearance-none cursor-pointer"
            >
              <option value="IT & Разработка">IT & Разработка</option>
              <option value="Маркетинг & PR">Маркетинг & PR</option>
              <option value="Продажи">Продажи</option>
              <option value="Дизайн & Creative">Дизайн & Creative</option>
              <option value="Финансы / Сервис">Финансы & Сервис</option>
              <option value="Все">Все разделы</option>
            </select>
          </div>
        </div>

        {/* Salary Slider Simulator */}
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-slate-100">
            <label className="text-xs font-bold text-slate-400 tracking-wider flex items-center gap-2 uppercase pl-1">
              <DollarSign className="w-4 h-4 text-slate-400" />
              Зарплата (сом)
            </label>
            <span className="text-[#0D9488] font-bold text-sm bg-[#0D9488]/10 px-3 py-1 rounded-lg">
              {salaryMin.toLocaleString()} - {salaryMax.toLocaleString()}
            </span>
          </div>
          
          <div className="space-y-3">
            <input
              type="range"
              min="20000"
              max="200000"
              step="5000"
              value={salaryMin}
              onChange={(e) => setSalaryMin(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0D9488]"
            />
            
            <div className="flex gap-4">
              <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                <span className="text-[11px] text-slate-400 font-bold block uppercase">Минимум</span>
                <span className="font-bold text-slate-800 text-sm mt-1 block">{salaryMin.toLocaleString()} сом</span>
              </div>
              <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                <span className="text-[11px] text-slate-400 font-bold block uppercase">Максимум</span>
                <span className="font-bold text-slate-800 text-sm mt-1 block">{salaryMax.toLocaleString()} сом</span>
              </div>
            </div>
          </div>
        </div>

        {/* Job Type Chips */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 tracking-wider flex items-center gap-2 uppercase">
            <Briefcase className="w-4 h-4 text-slate-400" />
            Тип занятости
          </label>
          <div className="flex flex-wrap gap-2.5">
            {['Full-time', 'Part-time', 'Remote', 'Internship'].map((type) => {
              const active = selectedTypes.includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleType(type)}
                  className={`px-4 py-2 rounded-xl font-semibold text-xs border transition-all active:scale-95 duration-100 ${
                    active 
                      ? 'bg-[#0D9488]/10 text-[#0c8277] border-[#0D9488]/30 shadow-sm' 
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Experience Level */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 tracking-wider flex items-center gap-2 uppercase">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            Уровень
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {['Entry', 'Junior', 'Middle', 'Senior'].map((lvl) => {
              const active = selectedLevels.includes(lvl);
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => toggleLevel(lvl)}
                  className={`py-3 px-2 text-center rounded-xl border font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    active 
                      ? 'bg-[#0D9488]/10 border-[#0D9488]/40 text-[#0c8277]' 
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {active && <CheckCircle className="w-3.5 h-3.5 text-[#0D9488]" />}
                  <span>{lvl}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Apply Button */}
        <button
          type="button"
          onClick={handleApplyClick}
          className="w-full bg-[#0D9488] hover:bg-[#0b7e74] text-white py-3.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] duration-150 text-center"
        >
          Применить фильтры
        </button>
      </section>

      {/* Suggested Jobs / Recent Searches list */}
      <section className="space-y-4 pb-6">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          Рекомендуемые вакансии ({filteredJobs.length})
        </h2>
        
        {filteredJobs.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl py-12 px-4 border border-dashed border-slate-300 text-center">
            <p className="text-slate-400 font-semibold mb-2">Ничего не найдено</p>
            <p className="text-slate-400 text-xs text-balance">
              Попробуйте изменить параметры фильтра или поисковый запрос.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJobs.map((job) => {
              const isBookmarked = savedJobIds.includes(job.id);
              return (
                <div
                  key={job.id}
                  onClick={() => onSelectJob(job.id)}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0D9488]/40 transition-all transform hover:-translate-y-0.5 group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-4">
                      {job.companyLogoUrl ? (
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 overflow-hidden shrink-0">
                          <img
                            alt={job.title}
                            src={job.companyLogoUrl}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain p-1"
                          />
                        </div>
                      ) : (
                        <div className={`w-12 h-12 rounded-xl ${job.logoBg} font-bold text-sm flex items-center justify-center shrink-0`}>
                          {job.companyInitials}
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0 pr-6 relative">
                        <h3 className="font-bold text-slate-900 group-hover:text-[#0D9488] transition-colors truncate text-base leading-snug">
                          {job.title}
                        </h3>
                        <p className="text-slate-400 text-xs font-semibold mt-0.5">
                          {job.companyName}
                        </p>
                        
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(job.id);
                          }}
                          className="absolute right-0 top-0.5 p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          <Bookmark 
                            className={`w-5 h-5 ${
                              isBookmarked ? 'fill-[#0D9488] text-[#0D9488]' : 'text-slate-400'
                            }`} 
                          />
                        </button>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 bg-slate-50 text-[11px] font-bold text-slate-600 rounded-lg">
                        {job.location}
                      </span>
                      <span className="px-2.5 py-1 bg-[#14b8a6]/5 text-[11px] font-bold text-[#0D9488] rounded-lg">
                        {job.salaryText}
                      </span>
                      <span className="px-2.5 py-1 bg-slate-50 text-[11px] font-bold text-slate-600 rounded-lg">
                        {job.jobType}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Recent queries list */}
        {recentQueries.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Недавние запросы
            </h3>
            <div className="space-y-1.5">
              {recentQueries.map((item) => (
                <div
                  key={item}
                  onClick={() => selectSuggestedQuery(item)}
                  className="flex items-center justify-between text-slate-700 text-sm p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <History className="text-slate-400 w-4 h-4" />
                    <span className="font-medium">{item}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => removeRecentQuery(item, e)}
                    className="text-slate-400 hover:text-slate-600 p-1 rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
