import React from 'react';
import {
  Home,
  GraduationCap,
  Zap,
  AlertTriangle,
  ArrowLeftRight,
  FileText,
  Users
} from 'lucide-react';
import StudentAvatar from '../common/StudentAvatar';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Início', sub: 'Dashboard Pedagógico', icon: Home },
  { id: 'prontuario', label: 'Alunos', sub: 'Prontuário Unificado', icon: GraduationCap },
  { id: 'registro-rapido', label: 'Registro Rápido', sub: 'Inspetores & Auxiliares', icon: Zap },
  { id: 'crises', label: 'Registros de Crise', sub: 'Desregulação & Gatilhos', icon: AlertTriangle },
  { id: 'transicoes', label: 'Transições', sub: 'Central de Transição', icon: ArrowLeftRight },
  { id: 'pei', label: 'PEI/PAEE', sub: 'Metas & Evolução', icon: FileText },
  { id: 'familia', label: 'Família & Rede', sub: 'Comunicação & LGPD', icon: Users }
];

export default function Sidebar({
  activeScreen,
  setActiveScreen,
  students,
  selectedStudent,
  setSelectedStudentId
}) {
  return (
    <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/80 p-3 lg:p-4 shrink-0 flex flex-col justify-between">
      <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition whitespace-nowrap lg:whitespace-normal ${
                isActive
                  ? 'bg-[#E2F1E5] text-[#1B5E20] font-extrabold shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-50 font-semibold'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#1B5E20]' : 'text-slate-500'}`} />
              <div>
                <span className="text-sm block leading-tight">{item.label}</span>
                <span className="text-[10px] font-normal text-slate-500 hidden lg:block">{item.sub}</span>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="hidden lg:block mt-6 pt-5 border-t border-slate-100 space-y-2.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
          Alunos Acompanhados ({students.length})
        </p>
        <div className="space-y-1">
          {students.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStudentId(st.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left text-xs transition ${
                selectedStudent.id === st.id
                  ? 'bg-emerald-50 text-[#1B5E20] font-bold border border-emerald-200'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <StudentAvatar student={st} size="sm" />
              <div className="truncate">
                <p className="truncate">{st.name}</p>
                <p className="text-[10px] text-slate-400">{st.fullClass} • Nível {st.supportLevel}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
