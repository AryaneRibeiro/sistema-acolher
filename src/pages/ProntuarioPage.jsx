import React, { useState } from 'react';
import {
  Edit3,
  Plus,
  FileText,
  MessageSquare,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  HeartPulse,
  FileCheck,
  Shield,
  Eye
} from 'lucide-react';
import StudentAvatar from '../components/common/StudentAvatar';

export default function ProntuarioPage({
  selectedStudent,
  setStudents,
  quickLogs,
  crises,
  auditLogs,
  setActiveScreen,
  registerAudit,
  triggerToast,
  setPdfModalData,
  openEditStudent,
  openCreateStudent
}) {
  const [prontuarioTab, setProntuarioTab] = useState('visao-geral');
  const [newStrategyInput, setNewStrategyInput] = useState('');
  const [newDocTitle, setNewDocTitle] = useState('');

  const studentLogs = quickLogs.filter((l) => l.studentId === selectedStudent.id);
  const studentCrises = crises.filter((c) => c.studentId === selectedStudent.id);

  const handleAddStrategy = (e) => {
    e.preventDefault();
    if (!newStrategyInput.trim()) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === selectedStudent.id
          ? { ...s, effectiveStrategies: [...s.effectiveStrategies, newStrategyInput.trim()] }
          : s
      )
    );
    registerAudit('Adicionou estratégia pedagógica eficaz', selectedStudent.name);
    setNewStrategyInput('');
    triggerToast('Nova estratégia adicionada ao prontuário!');
  };

  const handleAttachDocument = (e) => {
    e.preventDefault();
    if (!newDocTitle.trim()) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === selectedStudent.id
          ? {
              ...s,
              documents: [
                { id: 'doc-' + Date.now(), title: newDocTitle.trim(), date: '27/11/2026', type: 'Anexo Pedagógico', restricted: false },
                ...s.documents
              ]
            }
          : s
      )
    );
    registerAudit(`Anexou documento: ${newDocTitle.trim()}`, selectedStudent.name);
    setNewDocTitle('');
    triggerToast('Documento anexado ao prontuário unificado!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <StudentAvatar student={selectedStudent} size="lg" />
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">{selectedStudent.name}</h2>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-lg">
                {selectedStudent.grade} • {selectedStudent.classRoom}
              </span>
              <span className="bg-sky-100 text-sky-800 text-xs font-semibold px-3 py-1 rounded-lg">
                Nível de Suporte {selectedStudent.supportLevel}
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-lg">
                {selectedStudent.communication}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={openEditStudent}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition"
          >
            <Edit3 className="w-4 h-4 text-emerald-700" />
            Editar Cadastro
          </button>
          <button
            onClick={openCreateStudent}
            className="bg-emerald-50 hover:bg-emerald-100 text-[#1B5E20] border border-emerald-200 font-semibold text-sm px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition"
          >
            <Plus className="w-4 h-4" />
            Novo Aluno
          </button>
          <button
            onClick={() => {
              registerAudit('Exportou Prontuário Unificado PDF (R040)', selectedStudent.name);
              setPdfModalData({
                title: `Prontuário Unificado TEA - ${selectedStudent.name}`,
                subtitle: `${selectedStudent.grade} • ${selectedStudent.classRoom} | Nível de Suporte ${selectedStudent.supportLevel} | ${selectedStudent.communication}`,
                items: [
                  `Necessidades: ${selectedStudent.needsAndComm.join('; ')}`,
                  `Estratégias Eficazes: ${selectedStudent.effectiveStrategies.join('; ')}`,
                  `Gatilhos Sensoriais: ${selectedStudent.sensoryTriggers.map((t) => `${t.label} (${t.desc})`).join('; ')}`,
                  `Saúde & Cuidados (LGPD): ${selectedStudent.healthAndCare.dailyCare} ${selectedStudent.healthAndCare.crisisProtocol}`
                ]
              });
            }}
            className="bg-[#1B5E20] hover:bg-[#144718] text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4" />
            Exportar Prontuário PDF
            <FileText className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="border-b border-slate-200 flex overflow-x-auto gap-6 px-2">
        {[
          { id: 'visao-geral', label: 'Visão Geral' },
          { id: 'pedagogico', label: 'Pedagógico & PEI' },
          { id: 'comportamento', label: 'Comportamento & Sensorial' },
          { id: 'saude', label: 'Saúde & Medicamentos' },
          { id: 'historico', label: 'Histórico & Documentos' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setProntuarioTab(tab.id);
              if (tab.id === 'saude') {
                registerAudit('Visualizou aba Saúde & Medicamentos (LGPD)', selectedStudent.name);
              }
            }}
            className={`pb-3 text-sm font-bold whitespace-nowrap border-b-2 transition ${
              prontuarioTab === tab.id
                ? 'border-[#1B5E20] text-[#1B5E20]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {prontuarioTab === 'visao-geral' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B5E20] flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Necessidades e Comunicação</h3>
            </div>
            <ul className="space-y-3 text-slate-700 text-sm">
              {selectedStudent.needsAndComm.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B5E20] flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Estratégias Eficazes</h3>
            </div>
            <ul className="space-y-3 text-slate-700 text-sm">
              {selectedStudent.effectiveStrategies.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1B5E20] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B5E20] flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Aspectos Sensoriais e Gatilhos</h3>
            </div>
            <div className="space-y-4">
              {selectedStudent.sensoryTriggers.map((tr) => (
                <div key={tr.id} className="flex items-start gap-3">
                  <span className="bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
                    {tr.label}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{tr.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#1B5E20] flex items-center justify-center">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Medicamentos e Cuidados</h3>
              </div>
              <span className="bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold px-3 py-1 rounded-full">
                Acesso Restrito LGPD
              </span>
            </div>
            <div className="space-y-2.5 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Cuidados diários:</p>
              <p>{selectedStudent.healthAndCare.dailyCare}</p>
              <p className="pt-1">{selectedStudent.healthAndCare.crisisProtocol}</p>
            </div>
          </div>
        </div>
      )}

      {prontuarioTab === 'pedagogico' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Adaptações de Provas e Avaliações (R054)</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {selectedStudent.examAdaptations.map((ad, idx) => (
                <li key={idx} className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 flex items-center gap-2.5">
                  <FileCheck className="w-4 h-4 text-[#1B5E20] shrink-0" />
                  <span>{ad}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setActiveScreen('pei')}
              className="text-sm font-bold text-[#1B5E20] hover:underline flex items-center gap-1 pt-2"
            >
              Abrir Painel Completo de Metas do PEI/PAEE →
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Cadastrar Nova Estratégia Pedagógica (R024)</h3>
            <form onSubmit={handleAddStrategy} className="space-y-3">
              <input
                type="text"
                value={newStrategyInput}
                onChange={(e) => setNewStrategyInput(e.target.value)}
                placeholder="Ex: Utilizar apoio de blocos lógicos nas aulas de matemática..."
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                className="bg-[#1B5E20] hover:bg-[#144718] text-white text-sm font-semibold px-4 py-2 rounded-xl transition"
              >
                Adicionar Estratégia
              </button>
            </form>
            <div className="pt-2 space-y-2">
              {selectedStudent.effectiveStrategies.map((st, i) => (
                <div key={i} className="text-sm text-slate-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{st}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {prontuarioTab === 'comportamento' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Registros Rápidos e Ocorrências Recentes (R019)</h3>
              <button
                onClick={() => setActiveScreen('registro-rapido')}
                className="bg-emerald-50 text-[#1B5E20] text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-100"
              >
                + Novo Registro Rápido
              </button>
            </div>
            {studentLogs.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhuma ocorrência rápida registrada para este estudante.</p>
            ) : (
              <div className="space-y-3">
                {studentLogs.map((log) => (
                  <div key={log.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex flex-wrap gap-1.5">
                        {log.types.map((t) => (
                          <span key={t} className="bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
                            {t}
                          </span>
                        ))}
                        {log.observations.map((o) => (
                          <span key={o} className="bg-amber-100 text-amber-900 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            {o}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-slate-500">
                        {log.location} • {log.dateTime}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{log.note}</p>
                    <p className="text-xs text-slate-500 mt-1">Registrado por: {log.author}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Histórico de Episódios de Crise / Desregulação (R045)</h3>
              <button
                onClick={() => setActiveScreen('crises')}
                className="bg-emerald-50 text-[#1B5E20] text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-100"
              >
                + Registrar Episódio
              </button>
            </div>
            {studentCrises.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhum episódio de crise registrado.</p>
            ) : (
              <div className="space-y-3">
                {studentCrises.map((cr) => (
                  <div key={cr.id} className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/70">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900">
                        Intensidade: {cr.intensity} • Duração: {cr.duration}
                      </span>
                      <span className="text-xs text-slate-600">{cr.location} • {cr.date} às {cr.startTime}</span>
                    </div>
                    <p className="text-sm text-slate-800 mt-1"><strong>Situação:</strong> {cr.description}</p>
                    <p className="text-sm text-emerald-900 mt-1"><strong>Intervenção:</strong> {cr.intervention}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {prontuarioTab === 'saude' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Plano de Medicação e Cuidados Clínicos (R017 / R041)</h3>
            <span className="bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Protegido por LGPD
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-slate-800 mb-1">Prescrição e Horários</p>
              <p className="text-slate-700">{selectedStudent.healthAndCare.medicationPlan}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-slate-800 mb-1">Alergias e Restrições Alimentares</p>
              <p className="text-slate-700">{selectedStudent.healthAndCare.allergies}</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 md:col-span-2">
              <p className="font-bold text-emerald-950 mb-1">Protocolo de Acolhimento em Caso de Crise</p>
              <p className="text-emerald-900">{selectedStudent.healthAndCare.crisisProtocol}</p>
            </div>
          </div>
        </div>
      )}

      {prontuarioTab === 'historico' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Laudos e Documentos Anexados (R029 / R053)</h3>
            <form onSubmit={handleAttachDocument} className="flex gap-2">
              <input
                type="text"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                placeholder="Título do novo documento ou relatório..."
                className="flex-1 border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                className="bg-[#1B5E20] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#144718]"
              >
                Anexar
              </button>
            </form>
            <div className="space-y-2.5">
              {selectedStudent.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:bg-slate-50">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{doc.title}</p>
                    <p className="text-xs text-slate-500">{doc.type} • Adicionado em {doc.date}</p>
                  </div>
                  <button
                    onClick={() => triggerToast(`Visualizando documento: ${doc.title}`)}
                    className="p-2 text-emerald-700 hover:bg-emerald-50 rounded-lg"
                    title="Visualizar arquivo"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Log Imutável de Auditoria LGPD (R077 / R088)</h3>
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>{log.user}</span>
                    <span className="text-slate-500">{log.dateTime}</span>
                  </div>
                  <p className="text-slate-600 mt-1">
                    {log.action} • <strong className="text-emerald-800">{log.target}</strong>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
