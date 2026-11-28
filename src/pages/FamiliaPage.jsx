import React, { useState } from 'react';
import {
  MessageSquare,
  Video,
  Users,
  Lock,
  CheckCheck,
  Send,
  Plus,
  Calendar,
  Clock,
  MapPin
} from 'lucide-react';
import StudentAvatar from '../components/common/StudentAvatar';

export default function FamiliaPage({
  selectedStudent,
  messages,
  setMessages,
  therapists,
  setTherapists,
  meetingData,
  currentUser,
  registerAudit,
  triggerToast,
  setShowShareSummaryModal,
  setShowMinutesModal
}) {
  const [familySubTab, setFamilySubTab] = useState('comunicacao');
  const [chatInput, setChatInput] = useState('');

  const studentMessages = messages.filter((m) => m.studentId === selectedStudent.id);

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const isFamily = currentUser.roleKey === 'familia';
    const newMsg = {
      id: 'm-' + Date.now(),
      studentId: selectedStudent.id,
      senderName: isFamily ? `${currentUser.name} (Mãe)` : `${currentUser.name} (${currentUser.role.split(' ')[0]})`,
      senderRole: isFamily ? 'family' : 'school',
      time: '20:52',
      text: chatInput.trim(),
      read: true
    };
    setMessages((prev) => [...prev, newMsg]);
    setChatInput('');
    triggerToast('Mensagem enviada no Canal Direto Família & Escola.');
  };

  const handleToggleTherapistConsent = (therapistId) => {
    setTherapists((prev) =>
      prev.map((th) => {
        if (th.id !== therapistId) return th;
        const nextStatus = !th.authorized;
        registerAudit(
          `${nextStatus ? 'Concedeu' : 'Revogou'} consentimento LGPD para ${th.name}`,
          selectedStudent.name
        );
        triggerToast(
          nextStatus
            ? `Acesso autorizado para ${th.name} (${th.specialty}) conforme LGPD.`
            : `Acesso revogado imediatamente para ${th.name}.`,
          nextStatus ? 'success' : 'warning'
        );
        return { ...th, authorized: nextStatus };
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'comunicacao', label: 'Comunicação Direta', icon: MessageSquare },
          { id: 'reunioes', label: 'Reuniões & Atas', icon: Video },
          { id: 'rede', label: 'Rede Terapêutica', icon: Users },
          { id: 'lgpd', label: 'Autorizações LGPD', icon: Lock }
        ].map((sub) => {
          const Icon = sub.icon;
          return (
            <button
              key={sub.id}
              onClick={() => setFamilySubTab(sub.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                familySubTab === sub.id
                  ? 'bg-[#1B5E20] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {sub.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col min-h-[460px]">
          <div className="p-5 border-b border-slate-100 flex items-center gap-3.5">
            <StudentAvatar student={selectedStudent} size="md" />
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Canal Direto Família & Escola</h3>
              <p className="text-xs font-medium text-slate-500">
                {selectedStudent.name} • {selectedStudent.grade}
              </p>
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 overflow-y-auto max-h-[340px]">
            {studentMessages.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">
                Nenhuma mensagem trocada ainda para {selectedStudent.name}. Inicie o diálogo abaixo.
              </p>
            ) : (
              studentMessages.map((msg) => {
                const isFamily = msg.senderRole === 'family';
                return (
                  <div key={msg.id} className={`flex flex-col ${isFamily ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-md rounded-2xl px-4 py-3 text-sm shadow-xs ${
                        isFamily
                          ? 'bg-[#DDF0E1] text-slate-900 rounded-br-sm'
                          : 'bg-[#ECEFF1] text-slate-900 rounded-bl-sm'
                      }`}
                    >
                      <p className="text-xs font-extrabold text-slate-800 mb-1">
                        {msg.senderName} <span className="font-normal text-slate-500">({msg.time})</span>
                      </p>
                      <p className="leading-relaxed">{msg.text}</p>
                      {isFamily && (
                        <div className="flex justify-end mt-1 text-[#1B5E20]">
                          <CheckCheck className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSendChatMessage} className="p-4 border-t border-slate-100 flex gap-3">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button
              type="submit"
              className="bg-[#1B5E20] hover:bg-[#144718] text-white font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition"
            >
              Enviar
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-extrabold text-slate-900">Rede de Apoio Terapêutico</h4>
            </div>

            <div className="space-y-3">
              {therapists.map((th) => (
                <div key={th.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{th.name}</p>
                    <p className="text-xs text-slate-500">{th.specialty}</p>
                  </div>
                  <button
                    onClick={() => handleToggleTherapistConsent(th.id)}
                    title="Clique para conceder ou revogar autorização LGPD (R067)"
                    className={`text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer ${
                      th.authorized
                        ? 'bg-[#DDF0E1] text-[#1B5E20] hover:bg-emerald-200'
                        : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                    }`}
                  >
                    {th.authorized ? 'Autorizado' : 'Revogado'}
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowShareSummaryModal(true)}
              className="w-full bg-[#1B5E20] hover:bg-[#144718] text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Plus className="w-4 h-4" />
              Compartilhar Resumo
            </button>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-3.5">
            <h4 className="text-lg font-extrabold text-slate-900">Próxima Reunião de Alinhamento</h4>
            <div className="space-y-2 text-xs text-slate-700">
              <p className="flex items-center gap-2 font-bold text-slate-900">
                <Calendar className="w-4 h-4 text-[#1B5E20]" />
                {meetingData.title}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#1B5E20]" />
                Data e Hora: <strong>{meetingData.date} • {meetingData.time}</strong>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1B5E20]" />
                Local: <strong>{meetingData.location}</strong>
              </p>
            </div>
            <button
              onClick={() => setShowMinutesModal(true)}
              className="w-full bg-[#1B5E20] hover:bg-[#144718] text-white font-bold text-sm py-3 rounded-xl shadow-sm transition"
            >
              Ver Ata
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
