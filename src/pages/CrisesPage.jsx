import React, { useState } from 'react';
import {
  Zap,
  MapPin,
  Calendar,
  Eye,
  Clock,
  MessageSquare,
  HeartPulse,
  FileCheck
} from 'lucide-react';
import StudentAvatar from '../components/common/StudentAvatar';

export default function CrisesPage({
  students,
  selectedStudent,
  selectedStudentId,
  setSelectedStudentId,
  setStudents,
  crises,
  setCrises,
  currentUser,
  registerAudit,
  triggerToast
}) {
  const [crisisLocation, setCrisisLocation] = useState('Sala de Aula');
  const [crisisDate, setCrisisDate] = useState('2026-11-25');
  const [crisisStartTime, setCrisisStartTime] = useState('10:15');
  const [crisisIntensity, setCrisisIntensity] = useState('Leve');
  const [crisisDuration, setCrisisDuration] = useState('10');
  const [crisisDescription, setCrisisDescription] = useState('');
  const [crisisIntervention, setCrisisIntervention] = useState('');

  const handleSaveCrisis = (e) => {
    e.preventDefault();
    if (!crisisDescription.trim()) {
      triggerToast('Descreva o comportamento e os possíveis gatilhos observados.', 'error');
      return;
    }
    const newCrisis = {
      id: 'cr-' + Date.now(),
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      location: crisisLocation,
      date: crisisDate,
      startTime: crisisStartTime,
      duration: `${crisisDuration} min`,
      intensity: crisisIntensity,
      description: crisisDescription.trim(),
      intervention: crisisIntervention.trim() || 'Acolhimento sensorial e redução de estímulos ambientais.',
      author: currentUser.name
    };
    setCrises((prev) => [newCrisis, ...prev]);
    setStudents((prev) =>
      prev.map((s) => (s.id === selectedStudent.id ? { ...s, overloadAlerts: s.overloadAlerts + 1 } : s))
    );
    registerAudit(`Registrou episódio de crise (${crisisIntensity})`, selectedStudent.name);
    setCrisisDescription('');
    setCrisisIntervention('');
    triggerToast(`Episódio de crise (${crisisIntensity}) registrado no prontuário de ${selectedStudent.name}.`);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSaveCrisis} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Registrar Novo Episódio de Crise</h2>
            <p className="text-sm text-slate-600">Registre um novo episódio de crise ou desregulação do aluno de forma ágil</p>
          </div>
        </div>

        <div className="bg-[#E8F5E9]/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <StudentAvatar student={selectedStudent} size="md" />
            <div>
              <p className="text-base font-extrabold text-slate-900">Aluno: {selectedStudent.name}</p>
              <p className="text-xs font-medium text-slate-600">{selectedStudent.fullClass}</p>
            </div>
          </div>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="bg-white border border-emerald-600/40 text-[#1B5E20] font-semibold text-sm px-4 py-2 rounded-xl focus:outline-none"
          >
            {students.map((st) => (
              <option key={st.id} value={st.id}>
                Trocar Aluno: {st.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-base font-bold text-slate-800">
              <MapPin className="w-5 h-5 text-[#1B5E20]" />
              Localização
            </label>
            <select
              value={crisisLocation}
              onChange={(e) => setCrisisLocation(e.target.value)}
              className="w-full border border-emerald-600/50 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="Sala de Aula">Sala de Aula</option>
              <option value="Pátio">Pátio</option>
              <option value="Biblioteca">Biblioteca</option>
              <option value="Refeitório">Refeitório</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-base font-bold text-slate-800">
              <Calendar className="w-5 h-5 text-[#1B5E20]" />
              Data e Hora
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-xs font-semibold text-slate-600 block mb-1">Data do Episódio*</span>
                <input
                  type="date"
                  value={crisisDate}
                  onChange={(e) => setCrisisDate(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-600 block mb-1">Hora de Início*</span>
                <input
                  type="time"
                  value={crisisStartTime}
                  onChange={(e) => setCrisisStartTime(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-end">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-base font-bold text-slate-800">
              <Eye className="w-5 h-5 text-[#1B5E20]" />
              Intensidade da Crise
            </label>
            <div className="grid grid-cols-3 rounded-xl border border-slate-300 overflow-hidden">
              {['Leve', 'Moderada', 'Intensa'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setCrisisIntensity(level)}
                  className={`py-2.5 text-sm font-bold transition ${
                    crisisIntensity === level
                      ? 'bg-[#E8F5E9] text-[#1B5E20] shadow-inner'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-base font-bold text-slate-800">
              <Clock className="w-5 h-5 text-[#1B5E20]" />
              Duração (minutos)
            </label>
            <input
              type="number"
              min="1"
              max="120"
              value={crisisDuration}
              onChange={(e) => setCrisisDuration(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-base font-bold text-slate-800">
              <MessageSquare className="w-5 h-5 text-[#1B5E20]" />
              Descrição do Comportamento/Gatilho*
            </label>
            <textarea
              rows={3}
              value={crisisDescription}
              onChange={(e) => setCrisisDescription(e.target.value)}
              placeholder="Descrição Detalhada do Comportamento e Possíveis Gatilhos*"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-base font-bold text-slate-800">
              <HeartPulse className="w-5 h-5 text-[#1B5E20]" />
              Intervenção Realizada e Recuperação (R047/R048)
            </label>
            <textarea
              rows={3}
              value={crisisIntervention}
              onChange={(e) => setCrisisIntervention(e.target.value)}
              placeholder="Ex: Encaminhado para espaço calmo, oferecido abafador auricular..."
              className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-[#1B5E20] hover:bg-[#144718] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md flex items-center gap-2 transition"
          >
            <FileCheck className="w-4 h-4" />
            Salvar Registro
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Histórico de Episódios Registrados</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-700 font-bold">
                <th className="py-3 px-3">Aluno</th>
                <th className="py-3 px-3">Local</th>
                <th className="py-3 px-3">Data/Hora</th>
                <th className="py-3 px-3">Intensidade</th>
                <th className="py-3 px-3">Duração</th>
                <th className="py-3 px-3">Descrição & Intervenção</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {crises.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-bold text-slate-900">{c.studentName}</td>
                  <td className="py-3 px-3 text-slate-600">{c.location}</td>
                  <td className="py-3 px-3 text-slate-600">{c.date} • {c.startTime}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        c.intensity === 'Intensa'
                          ? 'bg-rose-100 text-rose-800'
                          : c.intensity === 'Moderada'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {c.intensity}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-700">{c.duration}</td>
                  <td className="py-3 px-3 text-slate-600 max-w-md">
                    <p>{c.description}</p>
                    <p className="text-xs text-emerald-800 mt-0.5">Intervenção: {c.intervention}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
