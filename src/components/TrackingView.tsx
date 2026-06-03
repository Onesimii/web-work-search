/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  Eye, 
  Trash2, 
  Send, 
  X,
  MapPin, 
  School, 
  Bolt,
  HelpCircle,
  Clock,
  ArrowRight,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Application } from '../types';

interface TrackingViewProps {
  applications: Application[];
  onSelectJob: (id: string) => void;
  onNavigateToTab: (tab: 'home' | 'search' | 'tracking' | 'profile') => void;
}

export const TrackingView: React.FC<TrackingViewProps> = ({
  applications,
  onSelectJob,
  onNavigateToTab
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'reviewing' | 'interview' | 'rejected'>('all');
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [feedbackAppId, setFeedbackAppId] = useState<string | null>(null);

  // Counters
  const countAll = applications.length;
  const countReviewing = applications.filter(a => a.status === 'reviewing').length;
  const countInterview = applications.filter(a => a.status === 'interview').length;
  const countRejected = applications.filter(a => a.status === 'rejected').length;

  const filteredApps = applications.filter(app => {
    if (activeFilter === 'all') return true;
    return app.status === activeFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'interview':
        return (
          <span className="bg-teal-50 text-[#0d6e66] px-3 py-1 rounded-full text-xs font-bold border border-teal-100 flex items-center gap-1.5 shadow-sm">
            <Calendar className="w-3.5 h-3.5" />
            Интервью
          </span>
        );
      case 'reviewing':
        return (
          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold border border-slate-200 flex items-center gap-1.5 shadow-sm">
            <Eye className="w-3.5 h-3.5" />
            На рассмотрении
          </span>
        );
      case 'rejected':
        return (
          <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-bold border border-red-100 flex items-center gap-1.5 shadow-sm">
            <X className="w-3.5 h-3.5" />
            Отказ
          </span>
        );
      default:
        return (
          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-100 flex items-center gap-1.5 shadow-sm">
            <Send className="w-3.5 h-3.5" />
            Отправлено
          </span>
        );
    }
  };

  const getPercentageColor = (status: string) => {
    if (status === 'interview') return 'bg-[#0D9488]';
    if (status === 'reviewing') return 'bg-slate-400';
    if (status === 'rejected') return 'bg-red-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-6">
      {/* Header Description */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Отклики</h2>
        <p className="text-slate-500 text-sm font-medium">
          Отслеживайте статус ваших заявлений на работу в режиме реального времени.
        </p>
      </div>

      {/* Filter Chips inside Bento Row */}
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all active:scale-95 duration-100 ${
            activeFilter === 'all'
              ? 'bg-[#14b8a6]/10 text-[#0c8277] border border-[#0D9488]/30 shadow-sm'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 border border-transparent'
          }`}
        >
          Все ({countAll})
        </button>
        <button
          onClick={() => setActiveFilter('reviewing')}
          className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all active:scale-95 duration-100 ${
            activeFilter === 'reviewing'
              ? 'bg-[#14b8a6]/10 text-[#0c8277] border border-[#0D9488]/30 shadow-sm'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 border border-transparent'
          }`}
        >
          На рассмотрении ({countReviewing})
        </button>
        <button
          onClick={() => setActiveFilter('interview')}
          className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all active:scale-95 duration-100 ${
            activeFilter === 'interview'
              ? 'bg-[#14b8a6]/10 text-[#0c8277] border border-[#0D9488]/30 shadow-sm'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 border border-transparent'
          }`}
        >
          Интервью ({countInterview})
        </button>
        <button
          onClick={() => setActiveFilter('rejected')}
          className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all active:scale-95 duration-100 ${
            activeFilter === 'rejected'
              ? 'bg-red-50 text-red-700 border border-red-200 shadow-sm'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 border border-transparent'
          }`}
        >
          Отказ ({countRejected})
        </button>
      </div>

      {/* Grid of applications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="group bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                {app.job.companyLogoUrl ? (
                  <div className="w-12 h-12 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center p-1 overflow-hidden shrink-0">
                    <img
                      alt={app.job.companyName}
                      className="w-full h-full object-contain"
                      src={app.job.companyLogoUrl}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className={`w-12 h-12 rounded-xl ${app.job.logoBg} font-bold text-base flex items-center justify-center shrink-0`}>
                    {app.job.companyInitials}
                  </div>
                )}
                
                {getStatusBadge(app.status)}
              </div>

              <h3 
                onClick={() => onSelectJob(app.job.id)}
                className="font-bold text-lg text-slate-900 group-hover:text-[#0D9488] transition-colors mb-1 cursor-pointer"
              >
                {app.job.title}
              </h3>
              <p className="text-slate-400 text-sm font-semibold mb-4">
                {app.job.companyName}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-500">
                  {app.job.location}
                </span>
                <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-500">
                  {app.job.salaryText}
                </span>
              </div>
            </div>

            {/* Bottom Progress details */}
            <div className="border-t border-slate-100 pt-4 mt-auto">
              {app.status === 'rejected' ? (
                <div>
                  <p className="text-xs font-bold text-slate-400 mb-2">Процесс завершен</p>
                  <button 
                    onClick={() => setFeedbackAppId(app.id)}
                    className="w-full text-[#0D9488] hover:text-[#0b7e74] font-bold text-xs flex items-center justify-between group/btn py-2 hover:bg-slate-50 rounded-xl px-2.5 transition-all text-left"
                  >
                    Посмотреть фидбек
                    <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-400">Прогресс отклика</p>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${getPercentageColor(app.status)}`}
                        style={{ width: `${app.progress}%` }}
                      ></div>
                    </div>
                    <span className="ml-4 text-xs font-extrabold text-[#0D9488]">{app.progress}%</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredApps.length === 0 && (
          <div className="bg-slate-50 rounded-2xl py-12 px-4 border border-dashed border-slate-300 text-center col-span-full">
            <p className="text-slate-400 font-semibold mb-2">Нет откликов с таким статусом</p>
            <p className="text-slate-400 text-xs">
              Перейдите во вкладку вакансий и оставьте свое резюме.
            </p>
          </div>
        )}
      </div>

      {/* Career Insight Bento Cards inside main tracking */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-[#0F172A] text-white p-6 rounded-2xl relative overflow-hidden shadow-lg flex flex-col justify-between">
          <div className="relative z-10 max-w-lg mb-6">
            <h3 className="text-xl font-bold mb-2 tracking-tight">Совет дня: Подготовьтесь к техническому интервью в Бишкеке</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Мы заметили, что у вас назначены собеседования на этой неделе. Ознакомьтесь с нашими подробными гайдами по техническим вопросам в местных и международных IT-компаниях Бишкека.
            </p>
          </div>
          <div className="relative z-10 self-start">
            <button
              onClick={() => setShowGuideModal(true)}
              className="bg-[#0D9488] hover:bg-[#0b7e74] text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:shadow-lg transition-all active:scale-95 duration-150"
            >
              Читать гайд
            </button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 translate-y-12 translate-x-12 shrink-0 pointer-events-none">
            <School className="w-64 h-64 text-white" />
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 p-6 rounded-2xl flex flex-col justify-between text-center border border-slate-200 shadow-sm">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-teal-50 text-[#0D9488] flex items-center justify-center mb-4 border border-teal-100">
              <Bolt className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-[#1F2937] text-base mb-1">Заполнение профиля</h4>
            <p className="text-slate-500 text-xs text-balance leading-relaxed mb-4">
              Профиль заполнен на 85%. Добавьте сертификаты, чтобы получать на 30% больше предложений!
            </p>
            
            <div className="w-full bg-slate-200 h-2 rounded-full relative mb-1.5 overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-[85%] bg-[#0D9488] rounded-full"></div>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => onNavigateToTab('profile')}
            className="text-[#0D9488] hover:text-[#0b7e74] text-sm font-bold mt-2"
          >
            Улучшить профиль
          </button>
        </div>
      </div>

      {/* Floating Action support button */}
      <button 
        onClick={() => setShowSupportModal(true)}
        className="fixed bottom-24 right-5 sm:right-6 w-14 h-14 bg-[#0D9488] hover:bg-[#0b7e74] text-white rounded-full shadow-xl flex items-center justify-center cursor-pointer transform hover:scale-105 active:scale-95 duration-150 z-40 transition-all border border-teal-500"
        title="Справочный центр"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Genuinely beautiful guide modal popup */}
      {showGuideModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowGuideModal(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 bg-teal-50 text-[#0D9488] flex items-center justify-center rounded-2xl">
              <School className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 pr-8">Гайд: Собеседование в Bishkek Tech</h3>
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                <strong>1. Локальные особенности:</strong> В большинстве ведущих IT-агентств Бишкека (например, FinTech KG, DataFlow, Codewave) технический этап длится 1-1.5 часа с упором на практическое лайв-кодирование.
              </p>
              <p>
                <strong>2. Фронтенд-требования:</strong> Ожидайте подробные вопросы по замыканию, событийному циклу, оптимизации рендеринга React, работе хуков и управлению глобальным стейтом (Zustand/Redux).
              </p>
              <p>
                <strong>3. Культурное соответствие:</strong> Покажите интерес к проектам компании и задайте встречные вопросы о процессах ревью кода, Docker-контейнеризации и CI/CD практиках.
              </p>
            </div>
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setShowGuideModal(false)}
                className="bg-[#0D9488] hover:bg-[#0b7e74] text-white px-6 py-2.5 rounded-xl font-bold text-xs"
              >
                Понятно, спасибо
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recruiter feedback modal popup */}
      {feedbackAppId && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <button 
              onClick={() => setFeedbackAppId(null)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-bold text-slate-900">Обратная связь по отклику</h3>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-700 text-sm italic leading-relaxed">
              "{applications.find(a => a.id === feedbackAppId)?.feedback || 'Обратная связь не предоставлена.'}"
            </div>
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
                <img
                  alt="Recruiter"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPvPBDd2W-MJXWR1IUWp03g4SqZrW4D-TbcHCIDcMW-EZqPoGboQ6r8DVHjDVgwxQ_ccQBt4b437RhDaPTW6ilfPxYKdj-s1VuAshGoqgS4BP1zth_oxVzNP1vNNQ1j5Uy9jMGpQS1lA-50cvzFOl5MnYi3ow6eh_VquDJx6RPQxjIO4dBBfjW1Fg0ZQ_GtLb70sdON6UJflV2DMKvsMO9Mgh6-lxkkmp0j00mOKw2JtDMkiQpb9qbsmFBzyj1loFN14rcfPDm1R4"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-xs">
                <p className="font-extrabold text-slate-800">HR-Департамент</p>
                <p className="text-slate-400">Kreativ Group</p>
              </div>
            </div>
            
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setFeedbackAppId(null)}
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-xs font-bold"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help & Support Modal Popup */}
      {showSupportModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative space-y-4">
            <button 
              onClick={() => setShowSupportModal(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 bg-teal-50 text-[#0D9488] flex items-center justify-center rounded-2xl">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Служба заботы BishkekJobs</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Нужна помощь с резюме, оформлением видео-презентации или возникли технические вопросы при отправке отклика? Напишите нам, мы с радостью поможем!
            </p>
            <div className="space-y-2">
              <a 
                href="mailto:support@bishkekjobs.pro"
                className="block text-center bg-[#0D9488] text-white py-3 rounded-xl font-bold text-xs"
              >
                support@bishkekjobs.pro
              </a>
              <button
                onClick={() => setShowSupportModal(false)}
                className="w-full text-center text-slate-500 hover:text-slate-700 font-bold text-xs py-2"
              >
                Назад к приложению
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
