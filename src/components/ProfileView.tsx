/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Edit, 
  MapPin, 
  Mail, 
  Check, 
  User, 
  FileText, 
  Video, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Settings,
  Bell,
  Shield,
  CreditCard,
  LogOut,
  ChevronRight,
  PlusCircle,
  X,
  Upload,
  RefreshCw
} from 'lucide-react';
import { Profile } from '../types';

interface ProfileViewProps {
  profile: Profile;
  onUpdateProfile: (updatedProfile: Profile) => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onUpdateProfile,
  onLogout
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [roleTitle, setRoleTitle] = useState(profile.title);
  const [email, setEmail] = useState(profile.email);
  const [location, setLocation] = useState(profile.location);

  // Resume state Sim
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedResumeName, setUploadedResumeName] = useState(profile.resumeFile.name);
  const [newResumeInput, setNewResumeInput] = useState('');

  // Settings modals
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [showSecuritySettings, setShowSecuritySettings] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);

  // Notifications states
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifPush, setNotifPush] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name,
      title: roleTitle,
      email,
      location
    });
    setIsEditing(false);
  };

  const handleUpdateResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResumeInput.trim()) return;
    
    onUpdateProfile({
      ...profile,
      resumeFile: {
        name: newResumeInput.endsWith('.pdf') ? newResumeInput : `${newResumeInput}.pdf`,
        updatedAt: 'Только что',
        size: '1.8 MB'
      }
    });

    setUploadedResumeName(newResumeInput.endsWith('.pdf') ? newResumeInput : `${newResumeInput}.pdf`);
    setNewResumeInput('');
    setIsUploading(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left column: Profile Details Card */}
        <div className="md:col-span-8 space-y-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-6 items-center sm:items-start relative">
            <div className="relative shrink-0">
              <div className="w-28 h-28 rounded-2xl overflow-hidden shadow-md border-2 border-slate-100 flex items-center justify-center bg-slate-50">
                <img
                  alt={profile.name}
                  src={profile.avatarUrl}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="absolute -bottom-2 -right-2 bg-[#0D9488] hover:bg-[#0b7e74] text-white p-2 rounded-xl shadow-md cursor-pointer active:scale-95 transition-all flex items-center justify-center border border-white"
                title="Редактировать личные данные"
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0 space-y-3">
              <div>
                <h2 className="font-bold text-2xl text-slate-900 tracking-tight leading-tight">
                  {profile.name}
                </h2>
                <p className="text-slate-500 font-medium text-sm mt-1 sm:text-base">
                  {profile.title}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center sm:justify-start pt-1">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 truncate max-w-[200px]">
                  <Mail className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{profile.email}</span>
                </div>
                {profile.isPro && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#14b8a6]/10 text-[#0c8277] rounded-xl text-xs font-extrabold border border-teal-200 shadow-sm leading-none">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>PRO Аккаунт</span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* resumes and Video presentations */}
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Мое резюме</h3>
              <button 
                onClick={() => setIsUploading(true)}
                className="text-[#0D9488] hover:text-[#0b7e74] font-bold text-xs flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                Обновить
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* PDF Resume card */}
              <div className="group p-4 border border-slate-200 hover:border-[#0D9488]/40 rounded-xl hover:bg-slate-50 transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center justify-center shrink-0 border border-red-100 shadow-sm">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 text-xs sm:text-sm truncate leading-snug">
                      {profile.resumeFile.name}
                    </p>
                    <p className="text-slate-400 text-[11px] font-semibold mt-1">
                      Обновлено {profile.resumeFile.updatedAt} &bull; {profile.resumeFile.size}
                    </p>
                  </div>
                </div>
              </div>

              {/* Video Pitch card */}
              <div className="group p-4 border border-slate-200 hover:border-[#0D9488]/40 rounded-xl hover:bg-slate-50 transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="bg-teal-50 text-[#0D9488] p-3 rounded-lg flex items-center justify-center shrink-0 border border-teal-100 shadow-sm">
                    <Video className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 text-xs sm:text-sm truncate leading-snug">
                      {profile.videoFile.name}
                    </p>
                    <p className="text-slate-400 text-[11px] font-semibold mt-1">
                      Обновлено {profile.videoFile.updatedAt} &bull; {profile.videoFile.size}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right column: Settings & stats lists */}
        <div className="md:col-span-4 flex flex-col gap-6">
          {/* Stats card */}
          <div className="bg-[#006a61] text-white p-5 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between h-40">
            <div className="relative z-10">
              <h4 className="text-xs font-bold text-teal-100 uppercase tracking-wider mb-1">
                Активность за месяц
              </h4>
              <div className="text-4xl font-extrabold leading-none tracking-tight">
                {profile.monthlyViews}
              </div>
              <p className="text-xs text-teal-100 font-semibold mt-1">
                просмотров вашего профиля
              </p>
            </div>
            
            <div className="relative z-10 flex items-center gap-1.5 text-teal-200 text-xs font-bold bg-teal-800/45 px-3 py-1.5 rounded-xl self-start">
              <TrendingUp className="w-4 h-4" />
              <span>+{profile.activityPercentage}% выше среднего</span>
            </div>

            <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
          </div>

          {/* Settings list */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
            <div className="p-4 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Settings className="w-4 h-4 text-slate-400" />
                Настройки
              </h3>
            </div>

            <div className="flex flex-col">
              {/* Account properties edit trigger */}
              <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <User className="text-slate-400 group-hover:text-[#0D9488] w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">Личные данные</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
              </button>

              {/* Push/Email notifications modal trigger */}
              <button 
                onClick={() => setShowNotificationSettings(true)}
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Bell className="text-slate-400 group-hover:text-[#0D9488] w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">Уведомления</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
              </button>

              {/* Security parameters trigger */}
              <button 
                onClick={() => setShowSecuritySettings(true)}
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Shield className="text-slate-400 group-hover:text-[#0D9488] w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">Безопасность</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
              </button>

              {/* Pricing detail modal */}
              <button 
                onClick={() => setShowBillingModal(true)}
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="text-slate-400 group-hover:text-[#0D9488] w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">Тарифный план</span>
                </div>
                <div className="flex items-center gap-1 font-bold">
                  <span className="text-xs text-[#0D9488] bg-[#0D9488]/10 px-2 py-0.5 rounded-lg mr-1 font-extrabold pb-1">PRO</span>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                </div>
              </button>

              {/* Sign out */}
              <button 
                onClick={onLogout}
                className="flex items-center justify-between p-4 hover:bg-red-50/50 transition-all text-left bg-transparent group border-t border-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <LogOut className="text-red-500 group-hover:text-red-700 w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-bold text-red-500 group-hover:text-red-700">Выйти</span>
                </div>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Editing dialog popup */}
      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <form 
            onSubmit={handleSaveProfile}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 relative"
          >
            <button 
              type="button" 
              onClick={() => setIsEditing(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900">Редактировать личные данные</h3>
            
            <div className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">ФИО студента/специалиста</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#0D9488] rounded-xl p-3 text-sm text-slate-800 outline-none focus:ring-1 focus:ring-[#0D9488]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Специализация (Должность)</label>
                <input
                  type="text"
                  required
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#0D9488] rounded-xl p-3 text-sm text-slate-800 outline-none focus:ring-1 focus:ring-[#0D9488]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Электронная почта</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#0D9488] rounded-xl p-3 text-sm text-slate-800 outline-none focus:ring-1 focus:ring-[#0D9488]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Место жительства (Город)</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#0D9488] rounded-xl p-3 text-sm text-slate-800 outline-none focus:ring-1 focus:ring-[#0D9488]"
                />
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 py-3 bg-slate-150 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-xs text-center border border-slate-200"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="flex-1 py-3 bg-[#0D9488] hover:bg-[#0b7e74] text-white font-bold rounded-xl text-xs text-center shadow"
              >
                Сохранить
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Upload Sim modal */}
      {isUploading && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <form 
            onSubmit={handleUpdateResume}
            className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 relative"
          >
            <button 
              type="button" 
              onClick={() => setIsUploading(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-5 h-5 text-[#0D9488]" />
              Загрузить новое резюме
            </h3>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              Введите имя файла резюме (мы автоматически преобразуем его во встроенный PDF-профиль и обновим информацию на платформе).
            </p>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wide">Имя файла (PDF)</label>
              <input
                type="text"
                required
                placeholder="например: Aziz_Ismailov_2026_Senior"
                value={newResumeInput}
                onChange={(e) => setNewResumeInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#0D9488] rounded-xl p-3 text-sm text-slate-800 outline-none focus:ring-1 focus:ring-[#0D9488]"
              />
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setIsUploading(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-xs text-center border border-slate-200"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-[#0D9488] hover:bg-[#0b7e74] text-white font-bold rounded-xl text-xs text-center shadow"
              >
                Обновить сейчас
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Settings Notification Modal */}
      {showNotificationSettings && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 relative">
            <button 
              onClick={() => setShowNotificationSettings(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-teal-50 text-[#0D9488] rounded-2xl flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Каналы уведомлений</h3>
            <p className="text-xs text-slate-500 leading-normal">
              Выберите способ получения оповещений о новых приглашениях на интервью и обратной связи.
            </p>
            <div className="space-y-4 pt-2">
              <label className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 cursor-pointer rounded-2xl select-none">
                <span className="text-sm font-bold text-slate-700">Отправлять на Email</span>
                <input 
                  type="checkbox" 
                  checked={notifEmail} 
                  onChange={(e) => setNotifEmail(e.target.checked)}
                  className="w-4 h-4 text-[#0D9488] focus:ring-[#0D9488] border-slate-300 rounded"
                />
              </label>
              <label className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 cursor-pointer rounded-2xl select-none">
                <span className="text-sm font-bold text-slate-700">Всплывающие PUSH сообщения</span>
                <input 
                  type="checkbox" 
                  checked={notifPush} 
                  onChange={(e) => setNotifPush(e.target.checked)}
                  className="w-4 h-4 text-[#0D9488] focus:ring-[#0D9488] border-slate-300 rounded"
                />
              </label>
            </div>
            <div className="pt-4">
              <button
                onClick={() => setShowNotificationSettings(false)}
                className="w-full bg-[#0D9488] text-white py-3 rounded-xl font-bold text-xs"
              >
                Сохранить параметры
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Security Modal */}
      {showSecuritySettings && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xs w-full p-6 shadow-2xl space-y-4 relative">
            <button 
              onClick={() => setShowSecuritySettings(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-teal-50 text-[#0D9488] rounded-2xl flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Безопасность профиля</h3>
            <p className="text-xs text-slate-500 leading-normal">
              Все ваши данные зашифрованы и защищены согласно политиками информационной безопасности BishkekJobs PRO 2026.
            </p>
            <p className="text-xs text-[#0D9488] bg-teal-50 border border-teal-100 rounded-xl p-3 font-semibold text-center italic">
              Двухфакторная авторизация через Telegram активна.
            </p>
            <div>
              <button
                onClick={() => setShowSecuritySettings(false)}
                className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold"
              >
                Понятно
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tariffs Billing Modal */}
      {showBillingModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 relative">
            <button 
              onClick={() => setShowBillingModal(false)}
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-teal-50 text-[#0D9488] rounded-2xl flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Премиум-тариф: PRO Аккаунт</h3>
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Ваш профиль всегда отображается в топе у рекрутеров Бишкека</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Приоритетный разбор откликов и фидбека за 24 часа.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Доступ к скрытым эксклюзивным вакансиям IT / Дизайна</span>
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Текущий тариф</p>
                <p className="text-slate-800 font-extrabold text-sm">PRO Годовой</p>
              </div>
              <span className="text-xs font-black text-[#0D9488] bg-[#0D9488]/10 px-3 py-1.5 rounded-xl">АКТИВЕН</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
