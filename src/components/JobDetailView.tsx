/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Coffee, 
  Sparkles, 
  BookOpen, 
  Building, 
  Layers, 
  Briefcase,
  Heart,
  ChevronRight,
  RefreshCw,
  X
} from 'lucide-react';
import { Job, Application } from '../types';

interface JobDetailViewProps {
  job: Job;
  savedJobIds: string[];
  applications: Application[];
  onToggleBookmark: (id: string) => void;
  onBack: () => void;
  onApplyJob: (job: Job) => void;
}

export const JobDetailView: React.FC<JobDetailViewProps> = ({
  job,
  savedJobIds,
  applications,
  onToggleBookmark,
  onBack,
  onApplyJob
}) => {
  const [isApplying, setIsApplying] = useState(false);
  const [showShareNotification, setShowShareNotification] = useState(false);
  const [mapZoomIn, setMapZoomIn] = useState(false);

  // Check if user has already applied for this job
  const hasApplied = applications.some((app) => app.job.id === job.id);
  const isBookmarked = savedJobIds.includes(job.id);

  const handleApplyClick = () => {
    if (hasApplied || isApplying) return;

    setIsApplying(true);
    setTimeout(() => {
      onApplyJob(job);
      setIsApplying(false);
    }, 1200);   // elegant loader transition
  };

  const handleShareClick = () => {
    // Clipboard copy mock
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/vacancies/${job.id}`);
    }
    setShowShareNotification(true);
    setTimeout(() => {
      setShowShareNotification(false);
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-32">
      {/* Detail view header bar */}
      <header className="sticky top-0 z-10 -mx-4 px-4 py-3 bg-slate-50/95 backdrop-blur flex justify-between items-center border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button 
            type="button" 
            onClick={onBack}
            className="p-2 hover:bg-slate-200 rounded-full text-slate-700 active:scale-90 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-slate-800" />
          </button>
          <span className="font-extrabold text-slate-800 text-lg">Вакансия</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            type="button" 
            onClick={handleShareClick}
            className="p-2 hover:bg-slate-200 rounded-full text-slate-600 active:scale-90 transition-transform"
            title="Поделиться ссылкой"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button 
            type="button" 
            onClick={() => onToggleBookmark(job.id)}
            className="p-2 hover:bg-slate-200 rounded-full text-slate-600 active:scale-90 transition-transform"
            title="Добавить в избранное"
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-[#0D9488] text-[#0D9488]' : ''}`} />
          </button>
        </div>
      </header>

      {/* Share Toast */}
      {showShareNotification && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-xl z-50 animate-bounce flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-[#14b8a6]" />
          <span>Ссылка скопирована в буфер обмена!</span>
        </div>
      )}

      {/* Grid of central content */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column details */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main card identifier */}
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                {job.companyLogoUrl ? (
                  <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center p-1.5 overflow-hidden shrink-0 shadow-sm">
                    <img 
                      alt={job.companyName}
                      className="w-full h-full object-contain"
                      src={job.companyLogoUrl}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className={`w-16 h-16 rounded-2xl ${job.logoBg} font-extrabold text-xl flex items-center justify-center shrink-0 shadow`}>
                    {job.companyInitials}
                  </div>
                )}

                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                    {job.title}
                  </h2>
                  <p className="text-[#0D9488] font-bold text-sm tracking-wide mt-1 uppercase">
                    {job.companyName}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick metrics grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col gap-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">Зарплата</span>
                <span className="text-[#0D9488] font-bold text-sm sm:text-[13px] whitespace-nowrap">{job.salaryText}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col gap-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">Локация</span>
                <span className="text-slate-700 font-bold text-sm sm:text-[13px]">{job.location}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col gap-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">Занятость</span>
                <span className="text-slate-700 font-bold text-sm sm:text-[13px]">{job.jobType}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col gap-0.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">Требуемый опыт</span>
                <span className="text-slate-700 font-bold text-sm sm:text-[13px]">{job.level === 'Senior' ? '3+ года' : '1-2 года'}</span>
              </div>
            </div>
          </section>

          {/* Description Section */}
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-3">Описание вакансии</h3>
              <p className="text-slate-600 text-sm whitespace-pre-wrap leading-relaxed">
                {job.description}
              </p>
            </div>

            {/* Requirements list checks */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-4">Требования</h3>
              <ul className="space-y-3">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-sm leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Perks blocks inside custom styled containers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-teal-50/40 p-5 rounded-2xl border border-teal-100">
              <div className="flex items-center gap-2 mb-2 text-[#0c7066]">
                <Coffee className="w-5 h-5 shrink-0" />
                <h4 className="font-bold text-sm">Бонусы офиса</h4>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{job.perks.office}</p>
            </div>
            
            <div className="bg-blue-50/40 p-5 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-2 mb-2 text-blue-700">
                <Sparkles className="w-5 h-5 shrink-0" />
                <h4 className="font-bold text-sm">Развитие и Рост</h4>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{job.perks.development}</p>
            </div>
          </div>
        </div>

        {/* Right column sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Copmany card */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">О компании</h4>
            
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${job.logoBg} font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0`}>
                {job.companyInitials}
              </div>
              
              <div>
                <p className="font-bold text-slate-900 text-sm leading-tight">{job.companyName}</p>
                <p className="text-[11px] font-bold text-slate-400 mt-0.5 uppercase tracking-wide">IT &amp; Программное обеспечение</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed italic">
              "{job.companyDescription}"
            </p>

            <button 
              type="button"
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all active:scale-[0.98]"
            >
              Все вакансии компании
            </button>
          </section>

          {/* Map view bento block */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div 
              onClick={() => setMapZoomIn(prev => !prev)}
              className="h-44 relative group cursor-pointer overflow-hidden border-b border-slate-100"
              title="Нажмите для приближения"
            >
              {/* Styled mock map representing grid lanes of Bishkek */}
              <div className="absolute inset-0 bg-[#E2E8F0] select-none flex items-center justify-center">
                {/* SVG/Design Bishkek map grids lines */}
                <svg className="w-full h-full opacity-45" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 30 L 400 30" stroke="#CBD5E1" strokeWidth="4" />
                  <path d="M 0 90 L 400 90" stroke="#CBD5E1" strokeWidth="4" />
                  <path d="M 0 140 L 400 140" stroke="#CBD5E1" strokeWidth="4" />
                  <path d="M 50 0 L 50 200" stroke="#CBD5E1" strokeWidth="4" />
                  <path d="M 120 0 L 120 200" stroke="#CBD5E1" strokeWidth="4" />
                  <path d="M 220 0 L 220 200" stroke="#CBD5E1" strokeWidth="4" />
                  <path d="M 320 0 L 320 200" stroke="#CBD5E1" strokeWidth="4" />
                  
                  {/* green park zones */}
                  <rect x="135" y="45" width="70" height="30" fill="#BBF7D0" rx="3" />
                  <rect x="65" y="105" width="40" height="25" fill="#BBF7D0" rx="3" />
                </svg>

                {/* location pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 transform scale-125 hover:scale-135">
                  <div className="w-8 h-8 rounded-full bg-[#0D9488]/20 flex items-center justify-center animate-ping absolute"></div>
                  <MapPin className="w-8 h-8 text-[#0D9488]" style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.2))' }} />
                </div>
              </div>

              {/* zoom in text hint */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-white">
                <p className="text-xs font-bold leading-normal">{job.address}</p>
                <p className="text-[10px] opacity-85 leading-normal">{job.officeBldg}</p>
              </div>
            </div>
          </section>

          {/* Steps of interview timeline */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Этапы отбора</h4>
            
            <div className="space-y-4 relative pl-3">
              <div className="flex items-center gap-3.5 relative z-10">
                <div className="w-6 h-6 rounded-full bg-[#0D9488] text-white flex items-center justify-center text-[10px] font-black shrink-0 shadow-sm leading-none">
                  1
                </div>
                <p className="text-xs font-bold text-slate-700">Скрининг резюме</p>
              </div>

              <div className="flex items-center gap-3.5 relative z-10">
                <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-black shrink-0 leading-none">
                  2
                </div>
                <p className="text-xs font-semibold text-slate-500">Техническое интервью</p>
              </div>

              <div className="flex items-center gap-3.5 relative z-10">
                <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-black shrink-0 leading-none">
                  3
                </div>
                <p className="text-xs font-semibold text-slate-500">Финальное собеседование</p>
              </div>

              {/* Timeline Connector path */}
              <div className="absolute left-[15px] top-6 bottom-4 w-0.5 bg-slate-200 z-0"></div>
            </div>
          </section>
        </aside>
      </main>

      {/* Floating Apply Bottom Bar */}
      <footer className="fixed bottom-0 left-0 w-full z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 shadow-xl">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
          <div className="hidden sm:block">
            <p className="font-bold text-slate-900 text-sm leading-snug">{job.title}</p>
            <p className="text-xs text-[#0D9488] font-bold mt-0.5">{job.companyName} &bull; {job.salaryText}</p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleApplyClick}
              disabled={hasApplied || isApplying}
              className={`flex-1 sm:w-48 py-3 rounded-xl font-bold text-xs sm:text-sm text-center shadow-md transition-all duration-200 select-none flex items-center justify-center gap-2 ${
                hasApplied
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none border border-slate-200'
                  : isApplying
                  ? 'bg-teal-700 text-white cursor-pointer active:scale-95'
                  : 'bg-[#0D9488] hover:bg-[#0b7e74] text-white active:scale-95 cursor-pointer hover:shadow-lg'
              }`}
            >
              {isApplying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Отправка отклика...</span>
                </>
              ) : hasApplied ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Отклик успешно подан</span>
                </>
              ) : (
                <span>Откликнуться на вакансию</span>
              )}
            </button>

            <button 
              type="button"
              onClick={() => onToggleBookmark(job.id)}
              className="p-3 border border-slate-300 hover:bg-slate-50 rounded-xl transition-all cursor-pointer text-slate-700 active:scale-90 flex items-center justify-center shrink-0"
            >
              <Heart className={`w-5 h-5 ${isBookmarked ? 'fill-[#0D9488] text-[#0D9488]' : ''}`} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
