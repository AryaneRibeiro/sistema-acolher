import React, { useState, useMemo } from 'react';
import {
  Plus,
  FileText,
  Calendar,
  BookOpen,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Eye,
  MessageSquare
} from 'lucide-react';
import StudentAvatar from '../components/common/StudentAvatar';

export default function PeiPage({
  selectedStudent,
  peiGoals,
  peiNotes,
  setPeiNotes,
  currentUser,
  triggerToast,
  setPdfModalData,
  setShowNewGoalModal,
  setEditingGoal,
  peiYear,
  setPeiYear,
  peiBimester,
  setPeiBimester
}) {
  const [peiSubject, setPeiSubject] = useState('Todas');
  const [newPeiNoteText, setNewPeiNoteText] = useState('');

  const studentPeiGoals = useMemo(() => {
    return peiGoals.filter((g) => {
      const matchStudent = g.studentId === selectedStudent.id;
      const matchSubject = peiSubject === 'Todas' || g.subject === peiSubject;
      return matchStudent && matchSubject;
    });
  }, [peiGoals, selectedStudent.id, peiSubject]);

  const peiStats = useMemo(() => {
    const allForStudent = peiGoals.filter((g) => g.studentId === selectedStudent.id);
    const total = allForStudent.length;
    const achieved = allForStudent.filter((g) => g.status === 'Alcançada').length;
    const inProgress = allForStudent.filter((g) => g.status === 'Em andamento').length;
    const inReview = allForStudent.filter((g) => g.status === 'Em revisão').length;
    const percent = total > 0 ? Math.round((achieved / total) * 100) : 0;

    const subjects = ['Português', 'Matemática', 'Ciências', 'História'];
    const bySubject = subjects.map((subj) => {
      const items = allForStudent.filter((g) => g.subject === subj);
      const avg = items.length > 0 ? Math.round(items.reduce((a, b) => a + b.progress, 0) / items.length) : 80;
      return { subject: subj, avg };
    });

    return { total, achieved, inProgress, inReview, percent, bySubject };
  }, [peiGoals, selectedStudent.id]);

  const studentNotes = peiNotes.filter((n) => n.studentId === selectedStudent.id);
  const strokeDasharray = `${peiStats.percent}, 100`;

  return (
    <div className="space-y-6">
      <div className="bg-[#E8F5E9]/70 rounded-2xl p-4 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <StudentAvatar student={selectedStudent} size="md" />
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{selectedStudent.name}</h2>
            <p className="text-xs font-medium text-slate-600">{selectedStudent.grade} • {selectedStudent.classRoom}</p>
          </div>
          <div className="h-8 w-px bg-emerald-200 hidden sm:block" />
          <span className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
            Nível de Suporte: {selectedStudent.supportLevel}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowNewGoalModal(true)}
            className="bg-white hover:bg-emerald-50 text-[#1B5E20] border border-emerald-600/40 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition"
          >
            <Plus className="w-4 h-4" />
            Nova Meta PEI
          </button>
          <button
            onClick={() =>
              setPdfModalData({
                title: `Relatório de Acompanhamento PEI/PAEE - ${selectedStudent.name}`,
                subtitle: `Ano Letivo: ${peiYear} • ${peiBimester} | Progresso Geral: ${peiStats.percent}% (${peiStats.achieved} de ${peiStats.total} metas alcançadas)`,
                items: studentPeiGoals.map(
                  (g) => `[${g.subject}] ${g.objective} — Progresso: ${g.progress}% (${g.status})`
                )
              })
            }
            className="bg-[#1B5E20] hover:bg-[#144718] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition"
          >
            <FileText className="w-4 h-4" />
            Exportar relatório PDF
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm">
          <Calendar className="w-4 h-4 text-[#1B5E20]" />
          <span className="text-slate-500">Ano letivo:</span>
          <select
            value={peiYear}
            onChange={(e) => setPeiYear(e.target.value)}
            className="font-bold text-slate-800 bg-transparent focus:outline-none"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm">
          <Calendar className="w-4 h-4 text-[#1B5E20]" />
          <span className="text-slate-500">Bimestre:</span>
          <select
            value={peiBimester}
            onChange={(e) => setPeiBimester(e.target.value)}
            className="font-bold text-slate-800 bg-transparent focus:outline-none"
          >
            <option value="4º Bimestre">4º Bimestre</option>
            <option value="3º Bimestre">3º Bimestre</option>
            <option value="2º Bimestre">2º Bimestre</option>
            <option value="1º Bimestre">1º Bimestre</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm">
          <BookOpen className="w-4 h-4 text-[#1B5E20]" />
          <span className="text-slate-500">Disciplina:</span>
          <select
            value={peiSubject}
            onChange={(e) => setPeiSubject(e.target.value)}
            className="font-bold text-slate-800 bg-transparent focus:outline-none"
          >
            <option value="Todas">Todas</option>
            <option value="Português">Português</option>
            <option value="Matemática">Matemática</option>
            <option value="Ciências">Ciências</option>
            <option value="História">História</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#E8F5E9]/70 rounded-2xl p-4 border border-emerald-200 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-white text-[#1B5E20] flex items-center justify-center shadow-sm">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Metas Cadastradas</p>
            <p className="text-2xl font-extrabold text-slate-900">{peiStats.total}</p>
          </div>
        </div>

        <div className="bg-[#E8F5E9]/70 rounded-2xl p-4 border border-emerald-200 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-[#1B5E20] text-white flex items-center justify-center shadow-sm">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Metas Alcançadas</p>
            <p className="text-2xl font-extrabold text-slate-900">{peiStats.achieved}</p>
          </div>
        </div>

        <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-white text-sky-700 flex items-center justify-center shadow-sm">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Em Andamento</p>
            <p className="text-2xl font-extrabold text-slate-900">{peiStats.inProgress}</p>
          </div>
        </div>

        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-sm">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Em Revisão</p>
            <p className="text-2xl font-extrabold text-slate-900">{peiStats.inReview}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="bg-[#1B5E20] text-white px-5 py-3 flex items-center justify-between">
            <span className="font-bold text-sm">Evolução por Disciplina</span>
            <span className="text-xs text-emerald-100">Média bimestral</span>
          </div>
          <div className="p-6 space-y-4">
            {peiStats.bySubject.map((item) => (
              <div key={item.subject} className="flex items-center gap-4">
                <span className="w-24 text-sm font-bold text-slate-700">{item.subject}</span>
                <div className="flex-1 bg-slate-100 h-3.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${item.avg}%` }}
                    className="h-full bg-[#43A047] rounded-full transition-all duration-500"
                  />
                </div>
                <span className="w-10 text-right text-sm font-extrabold text-slate-800">{item.avg}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          <div className="bg-[#1B5E20] text-white px-5 py-3 font-bold text-sm">
            Progresso Geral do PEI/PAEE
          </div>
          <div className="p-6 flex-1 flex items-center justify-center gap-6">
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="3.8"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#2E7D32"
                  strokeWidth="3.8"
                  strokeDasharray={strokeDasharray}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-extrabold text-[#1B5E20] leading-none">{peiStats.percent}%</span>
                <span className="text-[10px] font-semibold text-slate-500 mt-1">das metas<br />alcançadas</span>
              </div>
            </div>

            <div className="border-l border-slate-200 pl-5">
              <p className="text-lg font-extrabold text-slate-900">
                {peiStats.achieved} de {peiStats.total}
              </p>
              <p className="text-sm text-slate-600">metas alcançadas</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="bg-[#E8F5E9] px-5 py-3 flex items-center gap-2 text-[#1B5E20] font-bold text-sm">
            <FileText className="w-4 h-4" />
            <span>Metas Pedagógicas</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-700 font-bold text-xs">
                  <th className="py-3 px-4">Disciplina</th>
                  <th className="py-3 px-4">Objetivo de Aprendizagem</th>
                  <th className="py-3 px-4">Progresso</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Última Atualização</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {studentPeiGoals.map((goal) => (
                  <tr key={goal.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-slate-800">{goal.subject}</td>
                    <td className="py-3.5 px-4 text-slate-700 max-w-xs">{goal.objective}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div style={{ width: `${goal.progress}%` }} className="h-full bg-[#2E7D32]" />
                        </div>
                        <span className="font-bold text-slate-700">{goal.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold whitespace-nowrap ${
                          goal.status === 'Alcançada'
                            ? 'bg-emerald-100 text-emerald-800'
                            : goal.status === 'Em andamento'
                            ? 'bg-sky-100 text-sky-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {goal.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{goal.updatedAt}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setEditingGoal({ ...goal })}
                        className="border border-slate-300 hover:bg-emerald-50 text-slate-700 font-semibold px-2.5 py-1 rounded-lg inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#1B5E20]" />
                        Visualizar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          <div className="bg-[#E8F5E9] px-5 py-3 flex items-center justify-between text-[#1B5E20] font-bold text-sm">
            <span className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Observações Recentes
            </span>
          </div>
          <div className="p-4 space-y-3 flex-1">
            {studentNotes.map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-1">
                <p className="font-bold text-emerald-900">
                  • {n.date} • {n.author}
                </p>
                <p className="text-slate-700 leading-relaxed">{n.text}</p>
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newPeiNoteText.trim()) return;
                setPeiNotes((prev) => [
                  {
                    id: 'n-' + Date.now(),
                    studentId: selectedStudent.id,
                    date: '27/11/2026',
                    author: currentUser.name,
                    text: newPeiNoteText.trim()
                  },
                  ...prev
                ]);
                setNewPeiNoteText('');
                triggerToast('Observação pedagógica registrada!');
              }}
              className="pt-2 space-y-2"
            >
              <input
                type="text"
                value={newPeiNoteText}
                onChange={(e) => setNewPeiNoteText(e.target.value)}
                placeholder="Adicionar nova observação..."
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                className="w-full bg-[#1B5E20] text-white text-xs font-bold py-2 rounded-xl hover:bg-[#144718]"
              >
                Salvar Observação
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
