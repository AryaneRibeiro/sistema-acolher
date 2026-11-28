import React, { useState } from 'react';
import { Printer, X, Download } from 'lucide-react';

export default function SystemModals({
  pdfModalData,
  setPdfModalData,
  triggerToast,
  showStudentModal,
  setShowStudentModal,
  editingStudentMode,
  studentForm,
  setStudentForm,
  handleSaveStudent,
  activeTransitionModal,
  setActiveTransitionModal,
  activeTransition,
  setTransitions,
  handleAdvanceTransitionStep,
  showNewTransitionModal,
  setShowNewTransitionModal,
  newTrForm,
  setNewTrForm,
  handleCreateTransition,
  students,
  editingGoal,
  setEditingGoal,
  handleSaveGoalEdit,
  showNewGoalModal,
  setShowNewGoalModal,
  newGoalForm,
  setNewGoalForm,
  handleCreateGoal,
  showShareSummaryModal,
  setShowShareSummaryModal,
  selectedStudent,
  therapists,
  registerAudit,
  showMinutesModal,
  setShowMinutesModal,
  meetingData,
  setMeetingData
}) {
  const [newSceneTitle, setNewSceneTitle] = useState('');
  const [newSceneText, setNewSceneText] = useState('');
  const [newTimelineDate, setNewTimelineDate] = useState('');
  const [newTimelineTitle, setNewTimelineTitle] = useState('');
  const [newTimelineLoc, setNewTimelineLoc] = useState('');
  const [shareSections, setShareSections] = useState({
    rotina: true,
    estrategias: true,
    sensorial: true,
    pei: false
  });
  const [newMinuteLine, setNewMinuteLine] = useState('');

  return (
    <>
      {pdfModalData && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-[#1B5E20] font-extrabold">
                <Printer className="w-5 h-5" />
                <span>Pré-visualização de Documento PDF</span>
              </div>
              <button onClick={() => setPdfModalData(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-extrabold text-[#1B5E20]">SISTEMA ACOLHER • IFS CAMPUS LAGARTO</span>
                <span className="text-[11px] text-slate-500">Emitido em 27/11/2026</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">{pdfModalData.title}</h3>
              <p className="text-xs text-slate-600">{pdfModalData.subtitle}</p>
              <ul className="space-y-2 pt-2 text-xs text-slate-800">
                {pdfModalData.items.map((line, i) => (
                  <li key={i} className="p-2 bg-white rounded-lg border border-slate-200/80">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setPdfModalData(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Fechar
              </button>
              <button
                onClick={() => {
                  setPdfModalData(null);
                  triggerToast('Arquivo PDF gerado e baixado com sucesso!');
                }}
                className="bg-[#1B5E20] text-white text-sm font-bold px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-[#144718]"
              >
                <Download className="w-4 h-4" />
                Confirmar Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {showStudentModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveStudent} className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingStudentMode === 'create' ? 'Cadastrar Novo Aluno com TEA (R006)' : 'Editar Cadastro do Aluno (R007)'}
              </h3>
              <button type="button" onClick={() => setShowStudentModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nome Completo do Estudante*</label>
                <input
                  type="text"
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  placeholder="Ex: Gabriel Henrique Souza"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Série/Ano</label>
                  <select
                    value={studentForm.grade}
                    onChange={(e) => setStudentForm({ ...studentForm, grade: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    <option value="3º Ano">3º Ano</option>
                    <option value="4º Ano">4º Ano</option>
                    <option value="5º Ano">5º Ano</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Turma</label>
                  <select
                    value={studentForm.classRoom}
                    onChange={(e) => setStudentForm({ ...studentForm, classRoom: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    <option value="Turma A">Turma A</option>
                    <option value="Turma B">Turma B</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Turno</label>
                  <select
                    value={studentForm.shift}
                    onChange={(e) => setStudentForm({ ...studentForm, shift: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Nível de Suporte TEA</label>
                  <select
                    value={studentForm.supportLevel}
                    onChange={(e) => setStudentForm({ ...studentForm, supportLevel: Number(e.target.value) })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  >
                    <option value={1}>Nível 1 (Apoio Leve)</option>
                    <option value={2}>Nível 2 (Apoio Substancial)</option>
                    <option value={3}>Nível 3 (Apoio Muito Substancial)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Forma Principal de Comunicação</label>
                <input
                  type="text"
                  value={studentForm.communication}
                  onChange={(e) => setStudentForm({ ...studentForm, communication: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowStudentModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#1B5E20] text-white text-sm font-bold px-5 py-2 rounded-xl hover:bg-[#144718]"
              >
                Salvar Dados
              </button>
            </div>
          </form>
        </div>
      )}

      {activeTransitionModal && activeTransition && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">
                {activeTransitionModal === 'social-story' && `História Social Digital - ${activeTransition.studentName} (R068)`}
                {activeTransitionModal === 'schedule' && `Cronograma Visual de Transição - ${activeTransition.studentName} (R069)`}
                {activeTransitionModal === 'receipt' && `Comprovante Oficial de Ciência de Transição (R078)`}
                {activeTransitionModal === 'details' && `Detalhes da Transição Escolar - ${activeTransition.studentName}`}
              </h3>
              <button onClick={() => setActiveTransitionModal(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeTransitionModal === 'social-story' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTransition.socialStoryScenes.map((scene, idx) => (
                    <div key={scene.id} className="p-4 rounded-2xl bg-[#E8F5E9]/70 border border-emerald-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#1B5E20]">Cena {idx + 1}: {scene.title}</span>
                        <span className="text-2xl">{scene.emoji}</span>
                      </div>
                      <p className="text-xs text-slate-800 leading-relaxed">{scene.text}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-3 space-y-2">
                  <p className="text-xs font-bold text-slate-700">Adicionar Nova Cena Ilustrada:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newSceneTitle}
                      onChange={(e) => setNewSceneTitle(e.target.value)}
                      placeholder="Título da cena..."
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={newSceneText}
                      onChange={(e) => setNewSceneText(e.target.value)}
                      placeholder="Texto simples e literal para o aluno..."
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (!newSceneTitle.trim() || !newSceneText.trim()) return;
                        setTransitions((prev) =>
                          prev.map((t) =>
                            t.id === activeTransition.id
                              ? {
                                  ...t,
                                  socialStoryStatus: 'Disponível',
                                  socialStoryScenes: [
                                    ...t.socialStoryScenes,
                                    { id: Date.now(), title: newSceneTitle.trim(), text: newSceneText.trim(), emoji: '🌈' }
                                  ]
                                }
                              : t
                          )
                        );
                        setNewSceneTitle('');
                        setNewSceneText('');
                        triggerToast('Nova cena adicionada à História Social!');
                      }}
                      className="bg-emerald-100 text-[#1B5E20] font-bold text-xs px-3 py-2 rounded-xl hover:bg-emerald-200"
                    >
                      + Inserir Cena
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        triggerToast(`História Social compartilhada com a família de ${activeTransition.studentName}! (R070)`);
                        setActiveTransitionModal(null);
                      }}
                      className="bg-[#1B5E20] text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-[#144718]"
                    >
                      Compartilhar com Família (R070)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTransitionModal === 'schedule' && (
              <div className="space-y-4">
                <div className="space-y-2.5">
                  {activeTransition.timelineItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-2xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-500">{item.date} • Local: {item.location}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-3 space-y-2">
                  <p className="text-xs font-bold text-slate-700">Adicionar Novo Marco na Linha do Tempo:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={newTimelineDate}
                      onChange={(e) => setNewTimelineDate(e.target.value)}
                      placeholder="Data (ex: 24/11/2026)"
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={newTimelineTitle}
                      onChange={(e) => setNewTimelineTitle(e.target.value)}
                      placeholder="Atividade prevista..."
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={newTimelineLoc}
                      onChange={(e) => setNewTimelineLoc(e.target.value)}
                      placeholder="Local..."
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!newTimelineDate.trim() || !newTimelineTitle.trim()) return;
                        setTransitions((prev) =>
                          prev.map((t) =>
                            t.id === activeTransition.id
                              ? {
                                  ...t,
                                  scheduleStatus: 'Disponível',
                                  timelineItems: [
                                    ...t.timelineItems,
                                    {
                                      id: Date.now(),
                                      date: newTimelineDate.trim(),
                                      title: newTimelineTitle.trim(),
                                      location: newTimelineLoc.trim() || 'Sala de Aula',
                                      icon: '🗓️'
                                    }
                                  ]
                                }
                              : t
                          )
                        );
                        setNewTimelineDate('');
                        setNewTimelineTitle('');
                        setNewTimelineLoc('');
                        triggerToast('Marco adicionado e cronograma marcado como Disponível!');
                      }}
                      className="bg-emerald-100 text-[#1B5E20] font-bold text-xs px-3 py-2 rounded-xl"
                    >
                      + Adicionar Marco
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTransitionModal(null)}
                      className="bg-[#1B5E20] text-white font-bold text-xs px-4 py-2 rounded-xl"
                    >
                      Concluir Visualização
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTransitionModal === 'receipt' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2 text-xs">
                  <p className="font-extrabold text-[#1B5E20] uppercase">Atestado Institucional de Continuidade Pedagógica</p>
                  <p><strong>Estudante:</strong> {activeTransition.studentName} ({activeTransition.grade} • {activeTransition.classRoom})</p>
                  <p><strong>Tipo de Transição:</strong> {activeTransition.type}</p>
                  <p><strong>Profissional Anterior:</strong> {activeTransition.previousProf}</p>
                  <p><strong>Novo Profissional Vinculado:</strong> {activeTransition.newProf}</p>
                  <p>
                    <strong>Status de Ciência e Leitura do Prontuário:</strong>{' '}
                    {activeTransition.receiptConfirmed
                      ? `CONFIRMADO em ${activeTransition.receiptConfirmedAt}`
                      : 'PENDENTE DE CONFIRMAÇÃO'}
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setActiveTransitionModal(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Fechar
                  </button>
                  <button
                    onClick={() => {
                      setActiveTransitionModal(null);
                      triggerToast('Comprovante de Ciência exportado em PDF!');
                    }}
                    className="bg-[#1B5E20] text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    Baixar Comprovante PDF
                  </button>
                </div>
              </div>
            )}

            {activeTransitionModal === 'details' && (
              <div className="space-y-4 text-sm">
                <p className="text-slate-700">
                  Acompanhamento detalhado do processo de <strong>{activeTransition.type}</strong> do estudante{' '}
                  <strong>{activeTransition.studentName}</strong>.
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                  <p><strong>Etapa Atual:</strong> {activeTransition.currentStep} de 5</p>
                  <p><strong>Data Prevista de Efetivação:</strong> {activeTransition.expectedDate}</p>
                  <p><strong>Protocolo de Acolhimento (R072):</strong> Familiarização gradual com nova equipe docente e rotina visual.</p>
                </div>
                {activeTransition.currentStep < 5 && (
                  <button
                    onClick={() => {
                      handleAdvanceTransitionStep(activeTransition.id);
                      setActiveTransitionModal(null);
                    }}
                    className="w-full bg-[#1B5E20] text-white font-bold text-xs py-3 rounded-xl hover:bg-[#144718]"
                  >
                    Avançar para Próxima Etapa da Transição →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {showNewTransitionModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateTransition} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">Registrar Nova Transição Escolar</h3>
              <button type="button" onClick={() => setShowNewTransitionModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Aluno</label>
                <select
                  value={newTrForm.studentId}
                  onChange={(e) => setNewTrForm({ ...newTrForm, studentId: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.fullClass})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Tipo de Mudança</label>
                <select
                  value={newTrForm.type}
                  onChange={(e) => setNewTrForm({ ...newTrForm, type: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                >
                  <option value="Mudança de Professor">Mudança de Professor</option>
                  <option value="Mudança de Turno">Mudança de Turno</option>
                  <option value="Mudança de Série">Mudança de Série</option>
                  <option value="Transferência de Escola">Transferência de Escola</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Origem / Anterior</label>
                  <input
                    type="text"
                    value={newTrForm.previousProf}
                    onChange={(e) => setNewTrForm({ ...newTrForm, previousProf: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Destino / Novo</label>
                  <input
                    type="text"
                    value={newTrForm.newProf}
                    onChange={(e) => setNewTrForm({ ...newTrForm, newProf: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Data Prevista</label>
                <input
                  type="text"
                  value={newTrForm.expectedDate}
                  onChange={(e) => setNewTrForm({ ...newTrForm, expectedDate: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowNewTransitionModal(false)} className="px-4 py-2 text-sm text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="bg-[#1B5E20] text-white text-sm font-bold px-5 py-2 rounded-xl">
                Confirmar e Notificar
              </button>
            </div>
          </form>
        </div>
      )}

      {editingGoal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveGoalEdit} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">Atualizar Meta do PEI/PAEE</h3>
              <button type="button" onClick={() => setEditingGoal(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <p className="text-xs font-bold text-[#1B5E20]">{editingGoal.subject}</p>
              <p className="text-slate-800 font-medium">{editingGoal.objective}</p>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Status da Meta</label>
                <select
                  value={editingGoal.status}
                  onChange={(e) => setEditingGoal({ ...editingGoal, status: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                >
                  <option value="Alcançada">Alcançada</option>
                  <option value="Em andamento">Em andamento</option>
                  <option value="Em revisão">Em revisão</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Percentual de Progresso: {editingGoal.progress}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={editingGoal.progress}
                  onChange={(e) => setEditingGoal({ ...editingGoal, progress: Number(e.target.value) })}
                  className="w-full accent-[#1B5E20]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingGoal(null)} className="px-4 py-2 text-sm text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="bg-[#1B5E20] text-white text-sm font-bold px-5 py-2 rounded-xl">
                Salvar Progresso
              </button>
            </div>
          </form>
        </div>
      )}

      {showNewGoalModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateGoal} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">Cadastrar Nova Meta PEI/PAEE</h3>
              <button type="button" onClick={() => setShowNewGoalModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Disciplina</label>
                <select
                  value={newGoalForm.subject}
                  onChange={(e) => setNewGoalForm({ ...newGoalForm, subject: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                >
                  <option value="Português">Português</option>
                  <option value="Matemática">Matemática</option>
                  <option value="Ciências">Ciências</option>
                  <option value="História">História</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Objetivo de Aprendizagem*</label>
                <textarea
                  rows={2}
                  value={newGoalForm.objective}
                  onChange={(e) => setNewGoalForm({ ...newGoalForm, objective: e.target.value })}
                  placeholder="Descreva o objetivo pedagógico individualizado..."
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Status Inicial</label>
                <select
                  value={newGoalForm.status}
                  onChange={(e) => setNewGoalForm({ ...newGoalForm, status: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2"
                >
                  <option value="Em andamento">Em andamento</option>
                  <option value="Alcançada">Alcançada</option>
                  <option value="Em revisão">Em revisão</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowNewGoalModal(false)} className="px-4 py-2 text-sm text-slate-600">
                Cancelar
              </button>
              <button type="submit" className="bg-[#1B5E20] text-white text-sm font-bold px-5 py-2 rounded-xl">
                Cadastrar Meta
              </button>
            </div>
          </form>
        </div>
      )}

      {showShareSummaryModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">Compartilhar Resumo Terapêutico (R031)</h3>
              <button onClick={() => setShowShareSummaryModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Selecione as informações de <strong>{selectedStudent.name}</strong> que serão enviadas aos profissionais com consentimento LGPD ativo:
            </p>
            <div className="space-y-2 text-sm">
              {[
                { key: 'rotina', label: 'Rotina e Comunicação em Sala' },
                { key: 'estrategias', label: 'Estratégias Pedagógicas Eficazes' },
                { key: 'sensorial', label: 'Gatilhos Sensoriais e Ocorrências' },
                { key: 'pei', label: 'Evolução das Metas do PEI/PAEE' }
              ].map((opt) => (
                <label key={opt.key} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={shareSections[opt.key]}
                    onChange={() => setShareSections({ ...shareSections, [opt.key]: !shareSections[opt.key] })}
                    className="accent-[#1B5E20] w-4 h-4"
                  />
                  <span className="font-medium text-slate-800">{opt.label}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowShareSummaryModal(false)} className="px-4 py-2 text-sm text-slate-600">
                Cancelar
              </button>
              <button
                onClick={() => {
                  const authorizedCount = therapists.filter((t) => t.authorized).length;
                  setShowShareSummaryModal(false);
                  registerAudit('Compartilhou resumo com rede terapêutica autorizada', selectedStudent.name);
                  triggerToast(`Resumo enviado com segurança para ${authorizedCount} profissional(is) autorizado(s)!`);
                }}
                className="bg-[#1B5E20] text-white text-sm font-bold px-5 py-2 rounded-xl"
              >
                Enviar Resumo
              </button>
            </div>
          </div>
        </div>
      )}

      {showMinutesModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">Ata de Reunião Pedagógica (R061)</h3>
              <button onClick={() => setShowMinutesModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs space-y-1.5 bg-emerald-50/70 p-4 rounded-xl border border-emerald-200">
              <p><strong>Evento:</strong> {meetingData.title}</p>
              <p><strong>Data/Local:</strong> {meetingData.date} às {meetingData.time} • {meetingData.location}</p>
              <p><strong>Participantes:</strong> {meetingData.participants}</p>
              <p><strong>Pauta:</strong> {meetingData.agenda}</p>
            </div>
            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-800">Deliberações e Acordos Firmados:</p>
              {meetingData.minutes.map((line, idx) => (
                <p key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700">
                  {line}
                </p>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newMinuteLine.trim()) return;
                setMeetingData((prev) => ({
                  ...prev,
                  minutes: [...prev.minutes, `${prev.minutes.length + 1}. ${newMinuteLine.trim()}`]
                }));
                setNewMinuteLine('');
                triggerToast('Novo acordo registrado na ata da reunião!');
              }}
              className="flex gap-2 pt-1"
            >
              <input
                type="text"
                value={newMinuteLine}
                onChange={(e) => setNewMinuteLine(e.target.value)}
                placeholder="Adicionar novo acordo ou encaminhamento na ata..."
                className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs"
              />
              <button type="submit" className="bg-[#1B5E20] text-white text-xs font-bold px-4 py-2 rounded-xl">
                Registrar
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
