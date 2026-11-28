import React, { useState, useMemo } from 'react';
import {
  INITIAL_USERS,
  INITIAL_STUDENTS,
  INITIAL_QUICK_LOGS,
  INITIAL_CRISES,
  INITIAL_TRANSITIONS,
  INITIAL_PEI_GOALS,
  INITIAL_PEI_NOTES,
  INITIAL_MESSAGES,
  INITIAL_THERAPISTS,
  INITIAL_MEETING,
  INITIAL_AUDIT_LOGS
} from './data/mockData';

import Toast from './components/common/Toast';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import SystemModals from './components/modals/SystemModals';

import DashboardPage from './pages/DashboardPage';
import ProntuarioPage from './pages/ProntuarioPage';
import RegistroRapidoPage from './pages/RegistroRapidoPage';
import CrisesPage from './pages/CrisesPage';
import TransicoesPage from './pages/TransicoesPage';
import PeiPage from './pages/PeiPage';
import FamiliaPage from './pages/FamiliaPage';

const SCREEN_TITLES = {
  dashboard: 'Dashboard da Gestão Pedagógica',
  prontuario: 'Prontuário Unificado do Aluno',
  'registro-rapido': 'Registro Rápido de Ocorrências',
  crises: 'Registros de Crise e Desregulação',
  transicoes: 'Central de Transição Escolar',
  pei: 'Painel de Gestão e Acompanhamento do PEI/PAEE',
  familia: 'Portal da Família e Rede Terapêutica'
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState(INITIAL_USERS[0]);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [selectedStudentId, setSelectedStudentId] = useState('s1');
  const [quickLogs, setQuickLogs] = useState(INITIAL_QUICK_LOGS);
  const [crises, setCrises] = useState(INITIAL_CRISES);
  const [transitions, setTransitions] = useState(INITIAL_TRANSITIONS);
  const [selectedTransitionId, setSelectedTransitionId] = useState('tr1');
  const [peiGoals, setPeiGoals] = useState(INITIAL_PEI_GOALS);
  const [peiNotes, setPeiNotes] = useState(INITIAL_PEI_NOTES);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [therapists, setTherapists] = useState(INITIAL_THERAPISTS);
  const [meetingData, setMeetingData] = useState(INITIAL_MEETING);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  const [notifications, setNotifications] = useState([
    { id: 'not1', title: 'Transição Ativa: Pedro Henrique', desc: 'Preparação do aluno em andamento (Prof. Gabriel S.)', time: 'Há 10 min', unread: true, targetScreen: 'transicoes' },
    { id: 'not2', title: 'Novo Registro Rápido', desc: 'Gatilho sensorial (Som alto) registrado no Pátio', time: 'Há 35 min', unread: true, targetScreen: 'prontuario' },
    { id: 'not3', title: 'Reunião de Alinhamento', desc: 'Agendada para 28/11/2026 às 14:00', time: 'Hoje, 09:00', unread: false, targetScreen: 'familia' }
  ]);

  const [toast, setToast] = useState(null);
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  };

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedStudentId) || students[0],
    [students, selectedStudentId]
  );

  const activeTransition = useMemo(
    () => transitions.find((t) => t.id === selectedTransitionId) || transitions[0],
    [transitions, selectedTransitionId]
  );

  // Estados de Modais Globais
  const [pdfModalData, setPdfModalData] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudentMode, setEditingStudentMode] = useState('create');
  const [studentForm, setStudentForm] = useState({
    name: '',
    grade: '4º Ano',
    classRoom: 'Turma A',
    shift: 'Matutino',
    supportLevel: 1,
    communication: 'Comunicação Verbal',
    newNeed: '',
    newStrategy: ''
  });

  const [showNewTransitionModal, setShowNewTransitionModal] = useState(false);
  const [newTrForm, setNewTrForm] = useState({
    studentId: 's4',
    type: 'Mudança de Professor',
    previousProf: 'Profª Carla Dias',
    newProf: 'Prof. Gabriel Santos',
    expectedDate: '05/12/2026'
  });
  const [activeTransitionModal, setActiveTransitionModal] = useState(null);

  const [peiYear, setPeiYear] = useState('2026');
  const [peiBimester, setPeiBimester] = useState('4º Bimestre');
  const [editingGoal, setEditingGoal] = useState(null);
  const [showNewGoalModal, setShowNewGoalModal] = useState(false);
  const [newGoalForm, setNewGoalForm] = useState({ subject: 'Português', objective: '', progress: 25, status: 'Em andamento' });

  const [showMinutesModal, setShowMinutesModal] = useState(false);
  const [showShareSummaryModal, setShowShareSummaryModal] = useState(false);

  const registerAudit = (action, targetName) => {
    setAuditLogs((prev) => [
      {
        id: 'al-' + Date.now(),
        user: `${currentUser.name} (${currentUser.role})`,
        action,
        target: targetName,
        dateTime: '27/11/2026 • 20:52'
      },
      ...prev
    ]);
  };

  const openCreateStudent = () => {
    setEditingStudentMode('create');
    setStudentForm({
      name: '',
      grade: '4º Ano',
      classRoom: 'Turma A',
      shift: 'Matutino',
      supportLevel: 1,
      communication: 'Comunicação Verbal',
      newNeed: 'Apoio visual para organização de rotina',
      newStrategy: 'Antecipação prévia de mudanças de atividade'
    });
    setShowStudentModal(true);
  };

  const openEditStudent = () => {
    setEditingStudentMode('edit');
    setStudentForm({
      name: selectedStudent.name,
      grade: selectedStudent.grade,
      classRoom: selectedStudent.classRoom,
      shift: selectedStudent.shift,
      supportLevel: selectedStudent.supportLevel,
      communication: selectedStudent.communication,
      newNeed: selectedStudent.needsAndComm[0] || '',
      newStrategy: selectedStudent.effectiveStrategies[0] || ''
    });
    setShowStudentModal(true);
  };

  const handleSaveStudent = (e) => {
    e.preventDefault();
    if (!studentForm.name.trim()) {
      triggerToast('Informe o nome completo do estudante.', 'error');
      return;
    }
    if (editingStudentMode === 'create') {
      const created = {
        id: 's-' + Date.now(),
        name: studentForm.name.trim(),
        grade: studentForm.grade,
        classRoom: studentForm.classRoom,
        fullClass: `${studentForm.grade} ${studentForm.classRoom.replace('Turma ', '')}`,
        shift: studentForm.shift,
        supportLevel: Number(studentForm.supportLevel),
        communication: studentForm.communication,
        avatarBg: '#DCFCE7',
        hairColor: '#3E2723',
        shirtColor: '#2E7D32',
        needsAndComm: [studentForm.newNeed || 'Acompanhamento pedagógico individualizado'],
        effectiveStrategies: [studentForm.newStrategy || 'Instruções claras e apoio visual'],
        sensoryTriggers: [{ id: 'tr-' + Date.now(), label: 'Som alto', desc: 'Monitorar ambientes ruidosos.' }],
        healthAndCare: {
          dailyCare: 'Acompanhamento de rotina padrão.',
          crisisProtocol: 'Encaminhar à sala do AEE para autorregulação.',
          allergies: 'Nenhuma informada.',
          medicationPlan: 'Sem medicação no horário escolar.'
        },
        examAdaptations: ['Tempo estendido e enunciados objetivos'],
        documents: [{ id: 'doc-' + Date.now(), title: 'Ficha Inicial de Matrícula TEA', date: '27/11/2026', type: 'Cadastral', restricted: false }],
        inclusionScore: 85,
        overloadAlerts: 0
      };
      setStudents((prev) => [...prev, created]);
      setSelectedStudentId(created.id);
      registerAudit('Cadastrou novo aluno no sistema', created.name);
      triggerToast(`Aluno ${created.name} cadastrado com sucesso!`);
    } else {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === selectedStudent.id
            ? {
                ...s,
                name: studentForm.name.trim(),
                grade: studentForm.grade,
                classRoom: studentForm.classRoom,
                fullClass: `${studentForm.grade} ${studentForm.classRoom.replace('Turma ', '')}`,
                shift: studentForm.shift,
                supportLevel: Number(studentForm.supportLevel),
                communication: studentForm.communication
              }
            : s
        )
      );
      registerAudit('Atualizou dados cadastrais do aluno', studentForm.name.trim());
      triggerToast('Cadastro atualizado e registrado no histórico de auditoria.');
    }
    setShowStudentModal(false);
  };

  const handleAdvanceTransitionStep = (trId) => {
    setTransitions((prev) =>
      prev.map((t) => {
        if (t.id !== trId) return t;
        const nextStep = Math.min(5, t.currentStep + 1);
        const updatedDates = [...t.stepsDates];
        updatedDates[nextStep - 1] = '27/11/2026';
        return {
          ...t,
          currentStep: nextStep,
          status: nextStep === 5 ? 'Concluída' : 'Em andamento',
          stepsDates: updatedDates
        };
      })
    );
    registerAudit('Atualizou etapa do fluxo de transição escolar', activeTransition.studentName);
    triggerToast('Etapa da transição atualizada com sucesso!');
  };

  const handleCreateTransition = (e) => {
    e.preventDefault();
    const st = students.find((s) => s.id === newTrForm.studentId) || students[0];
    const created = {
      id: 'tr-' + Date.now(),
      studentId: st.id,
      studentName: st.name,
      grade: st.grade,
      classRoom: st.classRoom,
      period: '2026',
      type: newTrForm.type,
      previousProf: newTrForm.previousProf,
      newProf: newTrForm.newProf,
      expectedDate: newTrForm.expectedDate,
      status: 'Programada',
      currentStep: 2,
      stepsDates: ['27/11/2026', '27/11/2026', 'Pendente', 'Pendente', 'Pendente'],
      receiptConfirmed: false,
      receiptConfirmedAt: null,
      socialStoryStatus: 'Em elaboração',
      socialStoryDate: '27/11/2026',
      scheduleStatus: 'Em elaboração',
      scheduleDate: '27/11/2026',
      socialStoryScenes: [
        { id: 1, title: 'Preparando a Mudança', text: `Olá ${st.name.split(' ')[0]}, teremos uma novidade organizada com muito carinho para você!`, emoji: '🌟' }
      ],
      timelineItems: [
        { id: 1, date: newTrForm.expectedDate, title: `Início: ${newTrForm.type}`, location: st.fullClass, icon: '📅' }
      ],
      pastTransitions: [{ id: 'pt-' + Date.now(), type: 'Registro Inicial', year: '2026 • ' + st.grade }]
    };
    setTransitions((prev) => [created, ...prev]);
    setSelectedTransitionId(created.id);
    setShowNewTransitionModal(false);
    registerAudit(`Registrou nova transição (${newTrForm.type})`, st.name);
    triggerToast(`Transição registrada e notificações enviadas para ${st.name}!`);
  };

  const handleSaveGoalEdit = (e) => {
    e.preventDefault();
    if (!editingGoal) return;
    setPeiGoals((prev) =>
      prev.map((g) =>
        g.id === editingGoal.id
          ? {
              ...editingGoal,
              progress: editingGoal.status === 'Alcançada' ? 100 : Number(editingGoal.progress),
              updatedAt: '27/11/2026'
            }
          : g
      )
    );
    registerAudit(`Atualizou meta PEI (${editingGoal.subject})`, selectedStudent.name);
    setEditingGoal(null);
    triggerToast('Meta do PEI/PAEE atualizada! Indicadores recalculados.');
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!newGoalForm.objective.trim()) {
      triggerToast('Descreva o objetivo de aprendizagem da meta.', 'error');
      return;
    }
    const created = {
      id: 'g-' + Date.now(),
      studentId: selectedStudent.id,
      year: peiYear,
      bimester: peiBimester,
      subject: newGoalForm.subject,
      objective: newGoalForm.objective.trim(),
      progress: newGoalForm.status === 'Alcançada' ? 100 : Number(newGoalForm.progress),
      status: newGoalForm.status,
      updatedAt: '27/11/2026'
    };
    setPeiGoals((prev) => [created, ...prev]);
    setNewGoalForm({ subject: 'Português', objective: '', progress: 25, status: 'Em andamento' });
    setShowNewGoalModal(false);
    registerAudit(`Cadastrou nova meta PEI (${created.subject})`, selectedStudent.name);
    triggerToast('Nova meta pedagógica adicionada ao PEI/PAEE!');
  };

  return (
    <div className="min-h-screen bg-[#F5F8F6] text-slate-800 flex flex-col font-sans">
      <Toast toast={toast} />

      <Header
        screenTitle={SCREEN_TITLES[activeScreen]}
        students={students}
        selectedStudentId={selectedStudentId}
        setSelectedStudentId={setSelectedStudentId}
        notifications={notifications}
        setNotifications={setNotifications}
        showNotifications={showNotifications}
        setShowNotifications={setShowNotifications}
        setActiveScreen={setActiveScreen}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        showUserMenu={showUserMenu}
        setShowUserMenu={setShowUserMenu}
        triggerToast={triggerToast}
      />

      <div className="flex-1 flex flex-col lg:flex-row">
        <Sidebar
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          students={students}
          selectedStudent={selectedStudent}
          setSelectedStudentId={setSelectedStudentId}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeScreen === 'dashboard' && (
            <DashboardPage
              students={students}
              peiGoals={peiGoals}
              setPdfModalData={setPdfModalData}
            />
          )}

          {activeScreen === 'prontuario' && (
            <ProntuarioPage
              selectedStudent={selectedStudent}
              setStudents={setStudents}
              quickLogs={quickLogs}
              crises={crises}
              auditLogs={auditLogs}
              setActiveScreen={setActiveScreen}
              registerAudit={registerAudit}
              triggerToast={triggerToast}
              setPdfModalData={setPdfModalData}
              openEditStudent={openEditStudent}
              openCreateStudent={openCreateStudent}
            />
          )}

          {activeScreen === 'registro-rapido' && (
            <RegistroRapidoPage
              students={students}
              selectedStudent={selectedStudent}
              setSelectedStudentId={setSelectedStudentId}
              setStudents={setStudents}
              quickLogs={quickLogs}
              setQuickLogs={setQuickLogs}
              setNotifications={setNotifications}
              currentUser={currentUser}
              registerAudit={registerAudit}
              triggerToast={triggerToast}
            />
          )}

          {activeScreen === 'crises' && (
            <CrisesPage
              students={students}
              selectedStudent={selectedStudent}
              selectedStudentId={selectedStudentId}
              setSelectedStudentId={setSelectedStudentId}
              setStudents={setStudents}
              crises={crises}
              setCrises={setCrises}
              currentUser={currentUser}
              registerAudit={registerAudit}
              triggerToast={triggerToast}
            />
          )}

          {activeScreen === 'transicoes' && (
            <TransicoesPage
              students={students}
              transitions={transitions}
              setTransitions={setTransitions}
              selectedTransitionId={selectedTransitionId}
              setSelectedTransitionId={setSelectedTransitionId}
              therapists={therapists}
              auditLogs={auditLogs}
              registerAudit={registerAudit}
              triggerToast={triggerToast}
              setShowNewTransitionModal={setShowNewTransitionModal}
              setActiveTransitionModal={setActiveTransitionModal}
            />
          )}

          {activeScreen === 'pei' && (
            <PeiPage
              selectedStudent={selectedStudent}
              peiGoals={peiGoals}
              peiNotes={peiNotes}
              setPeiNotes={setPeiNotes}
              currentUser={currentUser}
              triggerToast={triggerToast}
              setPdfModalData={setPdfModalData}
              setShowNewGoalModal={setShowNewGoalModal}
              setEditingGoal={setEditingGoal}
              peiYear={peiYear}
              setPeiYear={setPeiYear}
              peiBimester={peiBimester}
              setPeiBimester={setPeiBimester}
            />
          )}

          {activeScreen === 'familia' && (
            <FamiliaPage
              selectedStudent={selectedStudent}
              messages={messages}
              setMessages={setMessages}
              therapists={therapists}
              setTherapists={setTherapists}
              meetingData={meetingData}
              currentUser={currentUser}
              registerAudit={registerAudit}
              triggerToast={triggerToast}
              setShowShareSummaryModal={setShowShareSummaryModal}
              setShowMinutesModal={setShowMinutesModal}
            />
          )}
        </main>
      </div>

      <SystemModals
        pdfModalData={pdfModalData}
        setPdfModalData={setPdfModalData}
        triggerToast={triggerToast}
        showStudentModal={showStudentModal}
        setShowStudentModal={setShowStudentModal}
        editingStudentMode={editingStudentMode}
        studentForm={studentForm}
        setStudentForm={setStudentForm}
        handleSaveStudent={handleSaveStudent}
        activeTransitionModal={activeTransitionModal}
        setActiveTransitionModal={setActiveTransitionModal}
        activeTransition={activeTransition}
        setTransitions={setTransitions}
        handleAdvanceTransitionStep={handleAdvanceTransitionStep}
        showNewTransitionModal={showNewTransitionModal}
        setShowNewTransitionModal={setShowNewTransitionModal}
        newTrForm={newTrForm}
        setNewTrForm={setNewTrForm}
        handleCreateTransition={handleCreateTransition}
        students={students}
        editingGoal={editingGoal}
        setEditingGoal={setEditingGoal}
        handleSaveGoalEdit={handleSaveGoalEdit}
        showNewGoalModal={showNewGoalModal}
        setShowNewGoalModal={setShowNewGoalModal}
        newGoalForm={newGoalForm}
        setNewGoalForm={setNewGoalForm}
        handleCreateGoal={handleCreateGoal}
        showShareSummaryModal={showShareSummaryModal}
        setShowShareSummaryModal={setShowShareSummaryModal}
        selectedStudent={selectedStudent}
        therapists={therapists}
        registerAudit={registerAudit}
        showMinutesModal={showMinutesModal}
        setShowMinutesModal={setShowMinutesModal}
        meetingData={meetingData}
        setMeetingData={setMeetingData}
      />
    </div>
  );
}
