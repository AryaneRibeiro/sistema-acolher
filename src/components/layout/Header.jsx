import React from 'react';
import { Bell, ChevronDown, CheckCircle2 } from 'lucide-react';
import AcolherLogo from '../common/AcolherLogo';
import { INITIAL_USERS } from '../../data/mockData';

export default function Header({
  screenTitle,
  students,
  selectedStudentId,
  setSelectedStudentId,
  notifications,
  setNotifications,
  showNotifications,
  setShowNotifications,
  setActiveScreen,
  currentUser,
  setCurrentUser,
  showUserMenu,
  setShowUserMenu,
  triggerToast
}) {
  const unreadNotifsCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="bg-[#E4F2E7] border-b border-emerald-200/80 px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-4 lg:gap-6">
        <AcolherLogo />
        <div className="h-7 w-px bg-emerald-700/20 hidden sm:block" />
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
          {screenTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden md:flex items-center gap-2 bg-white/90 border border-emerald-200 rounded-xl px-3 py-1.5 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Estudante:</span>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="text-xs font-extrabold text-[#1B5E20] bg-transparent focus:outline-none cursor-pointer"
          >
            {students.map((st) => (
              <option key={st.id} value={st.id}>
                {st.name} ({st.fullClass})
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            className="relative p-2 rounded-xl hover:bg-emerald-200/50 text-slate-700 transition"
            title="Notificações do Sistema"
          >
            <Bell className="w-6 h-6" />
            {unreadNotifsCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-40 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-sm font-extrabold text-slate-900">Alertas & Notificações</span>
                <button
                  onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))}
                  className="text-xs font-semibold text-[#1B5E20] hover:underline"
                >
                  Marcar como lidas
                </button>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      setActiveScreen(n.targetScreen);
                      setShowNotifications(false);
                    }}
                    className={`p-2.5 rounded-xl cursor-pointer transition text-xs ${
                      n.unread ? 'bg-emerald-50/90 border border-emerald-200' : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <p className="font-bold text-slate-900">{n.title}</p>
                    <p className="text-slate-600 mt-0.5">{n.desc}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2.5 bg-white/80 hover:bg-white border border-emerald-200/80 px-3 py-1.5 rounded-2xl transition"
          >
            <div className={`w-8 h-8 rounded-full ${currentUser.avatarColor} text-white font-bold text-xs flex items-center justify-center`}>
              {currentUser.name.charAt(0)}
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-extrabold text-slate-900 leading-tight">{currentUser.name}</p>
              <p className="text-[11px] text-slate-600 leading-tight">{currentUser.role}</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-40">
              <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Alternar Perfil (Simulação R001)
              </p>
              {INITIAL_USERS.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    setCurrentUser(u);
                    setShowUserMenu(false);
                    triggerToast(`Perfil alterado para: ${u.name} (${u.role})`);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition ${
                    currentUser.id === u.id ? 'bg-emerald-50 text-[#1B5E20] font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div>
                    <p className="font-bold">{u.name}</p>
                    <p className="text-[11px] text-slate-500">{u.role}</p>
                  </div>
                  {currentUser.id === u.id && <CheckCircle2 className="w-4 h-4 text-[#1B5E20]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
