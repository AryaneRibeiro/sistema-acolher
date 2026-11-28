import React, { useState } from 'react';
import {
  Zap,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Eye,
  MessageSquare,
  MapPin,
  Calendar,
  FileCheck
} from 'lucide-react';
import StudentAvatar from '../components/common/StudentAvatar';

export default function RegistroRapidoPage({
  students,
  selectedStudent,
  setSelectedStudentId,
  setStudents,
  quickLogs,
  setQuickLogs,
  setNotifications,
  currentUser,
  registerAudit,
  triggerToast
}) {
  const [qrTypes, setQrTypes] = useState(['Gatilho Sensorial']);
  const [qrObserved, setQrObserved] = useState(['Som alto']);
  const [qrOtherText, setQrOtherText] = useState('');
  const [qrNote, setQrNote] = useState('');
  const [qrLocation, setQrLocation] = useState('Sala 205');
  const [qrDateTime, setQrDateTime] = useState('16/11/2026 • 15:20');
  const [showQuickStudentPicker, setShowQuickStudentPicker] = useState(false);

  const toggleSelection = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter((i) => i !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleSaveQuickRecord = (e) => {
    e.preventDefault();
    if (qrTypes.length === 0 || qrObserved.length === 0) {
      triggerToast('Selecione ao menos um Tipo de Registro e o que foi observado.', 'error');
      return;
    }
    const observedList = qrObserved.map((item) =>
      item === 'Outro' && qrOtherText.trim() ? `Outro: ${qrOtherText.trim()}` : item
    );
    const newEntry = {
      id: 'ql-' + Date.now(),
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      types: qrTypes,
      observations: observedList,
      note: qrNote.trim() || 'Registro rápido efetuado durante acompanhamento de rotina.',
      location: qrLocation,
      dateTime: qrDateTime,
      author: `${currentUser.name} (${currentUser.role})`
    };

    setQuickLogs((prev) => [newEntry, ...prev]);

    if (qrTypes.includes('Gatilho Sensorial') || qrTypes.includes('Ocorrência')) {
      setStudents((prev) =>
        prev.map((s) => (s.id === selectedStudent.id ? { ...s, overloadAlerts: s.overloadAlerts + 1 } : s))
      );
    }

    setNotifications((prev) => [
      {
        id: 'not-' + Date.now(),
        title: `Registro Rápido: ${selectedStudent.name}`,
        desc: `${qrTypes.join(', ')} • Local: ${qrLocation}`,
        time: 'Agora mesmo',
        unread: true,
        targetScreen: 'prontuario'
      },
      ...prev
    ]);

    registerAudit(`Registrou ocorrência rápida (${qrTypes.join(', ')})`, selectedStudent.name);
    setQrNote('');
    setQrOtherText('');
    triggerToast(`Registro rápido salvo com sucesso para ${selectedStudent.name}!`);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSaveQuickRecord} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Registro Rápido</h2>
            <p className="text-sm text-slate-600">Registre uma ocorrência ou observação de forma ágil</p>
          </div>
        </div>

        <div className="bg-[#E8F5E9]/80 border border-emerald-200/80 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 relative">
          <div className="flex items-center gap-3.5">
            <StudentAvatar student={selectedStudent} size="md" />
            <div>
              <p className="text-base font-extrabold text-slate-900">Aluno: {selectedStudent.name}</p>
              <p className="text-xs font-medium text-slate-600">{selectedStudent.grade} • {selectedStudent.classRoom}</p>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowQuickStudentPicker(!showQuickStudentPicker)}
              className="bg-white hover:bg-emerald-50 text-[#1B5E20] border border-emerald-600/40 font-semibold text-sm px-4 py-2 rounded-xl flex items-center gap-2 transition"
            >
              <RefreshCw className="w-4 h-4" />
              Trocar Aluno
            </button>

            {showQuickStudentPicker && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-30">
                {students.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setSelectedStudentId(st.id);
                      setShowQuickStudentPicker(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 flex items-center justify-between ${
                      st.id === selectedStudent.id ? 'font-bold text-[#1B5E20] bg-emerald-50/60' : 'text-slate-700'
                    }`}
                  >
                    <span>{st.name}</span>
                    <span className="text-xs text-slate-400">{st.fullClass}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-slate-200 rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-[#1B5E20] font-bold text-base">
              <AlertTriangle className="w-5 h-5" />
              <span>Tipo de Registro</span>
            </div>
            <div className="space-y-3">
              {['Ocorrência', 'Gatilho Sensorial', 'Evento de Convivência', 'Comportamento Positivo'].map((item) => {
                const checked = qrTypes.includes(item);
                return (
                  <label
                    key={item}
                    onClick={() => toggleSelection(qrTypes, setQrTypes, item)}
                    className="flex items-center gap-3 cursor-pointer select-none group"
                  >
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition ${
                        checked
                          ? 'bg-[#1B5E20] border-[#1B5E20] text-white'
                          : 'border-[#1B5E20]/60 bg-white group-hover:border-[#1B5E20]'
                      }`}
                    >
                      {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-sm font-medium text-slate-800">{item}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-[#1B5E20] font-bold text-base">
              <Eye className="w-5 h-5" />
              <span>O que foi observado?</span>
            </div>
            <div className="space-y-3">
              {['Som alto', 'Mudança na rotina', 'Ambiente muito movimentado', 'Dificuldade de comunicação'].map((item) => {
                const checked = qrObserved.includes(item);
                return (
                  <label
                    key={item}
                    onClick={() => toggleSelection(qrObserved, setQrObserved, item)}
                    className="flex items-center gap-3 cursor-pointer select-none group"
                  >
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition ${
                        checked
                          ? 'bg-[#1B5E20] border-[#1B5E20] text-white'
                          : 'border-[#1B5E20]/60 bg-white group-hover:border-[#1B5E20]'
                      }`}
                    >
                      {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-sm font-medium text-slate-800">{item}</span>
                  </label>
                );
              })}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleSelection(qrObserved, setQrObserved, 'Outro')}
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition ${
                    qrObserved.includes('Outro')
                      ? 'bg-[#1B5E20] border-[#1B5E20] text-white'
                      : 'border-[#1B5E20]/60 bg-white'
                  }`}
                >
                  {qrObserved.includes('Outro') && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
                <span className="text-sm font-medium text-slate-800">Outro</span>
                <input
                  type="text"
                  value={qrOtherText}
                  onChange={(e) => {
                    setQrOtherText(e.target.value);
                    if (e.target.value && !qrObserved.includes('Outro')) {
                      setQrObserved([...qrObserved, 'Outro']);
                    }
                  }}
                  placeholder="Especifique..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-2xl p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[#1B5E20] font-bold text-base">
            <MessageSquare className="w-5 h-5" />
            <span>Observação (opcional)</span>
          </div>
          <textarea
            rows={2}
            value={qrNote}
            onChange={(e) => setQrNote(e.target.value)}
            placeholder="Descreva brevemente o que aconteceu..."
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="bg-[#E8F5E9]/70 border border-emerald-200/80 rounded-xl px-4 py-2.5 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#1B5E20] shrink-0" />
            <div className="flex-1">
              <span className="text-[11px] font-bold text-emerald-800 block">Local</span>
              <select
                value={qrLocation}
                onChange={(e) => setQrLocation(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
              >
                <option value="Sala 205">Sala 205</option>
                <option value="Pátio">Pátio</option>
                <option value="Refeitório">Refeitório</option>
                <option value="Biblioteca">Biblioteca</option>
                <option value="Quadra Poliesportiva">Quadra Poliesportiva</option>
              </select>
            </div>
          </div>

          <div className="bg-[#E8F5E9]/70 border border-emerald-200/80 rounded-xl px-4 py-2.5 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#1B5E20] shrink-0" />
            <div className="flex-1">
              <span className="text-[11px] font-bold text-emerald-800 block">Data e Hora</span>
              <input
                type="text"
                value={qrDateTime}
                onChange={(e) => setQrDateTime(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-full min-h-[52px] bg-[#1B5E20] hover:bg-[#144718] text-white font-bold text-base px-6 py-3 rounded-xl shadow-md flex items-center justify-center gap-2.5 transition"
          >
            <FileCheck className="w-5 h-5" />
            Salvar Registro
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
        <h3 className="text-base font-bold text-slate-800 mb-3">Últimos Registros Rápidos Salvos</h3>
        <div className="space-y-2.5">
          {quickLogs.slice(0, 4).map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-sm">
              <div>
                <span className="font-bold text-slate-900">{item.studentName}</span>
                <span className="mx-2 text-slate-300">|</span>
                <span className="text-emerald-800 font-semibold">{item.types.join(', ')}</span>
                <span className="text-slate-600"> ({item.observations.join(', ')})</span>
                <p className="text-xs text-slate-600 mt-0.5">{item.note}</p>
              </div>
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                {item.location} • {item.dateTime}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
