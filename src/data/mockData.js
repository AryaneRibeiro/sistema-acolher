// ============================================================================
// DADOS MOCADOS (MOCK DATA) - ALINHADOS AOS REQUISITOS R001 A R090
// ============================================================================

export const INITIAL_USERS = [
  { id: 'u1', name: 'Mariana Costa', role: 'Coordenação Pedagógica', roleKey: 'coordenacao', avatarColor: 'bg-emerald-700' },
  { id: 'u2', name: 'Juliana Martins', role: 'Inspetora Escolar', roleKey: 'inspetora', avatarColor: 'bg-teal-700' },
  { id: 'u3', name: 'Gabriel Santos', role: 'Professor Titular (4º A)', roleKey: 'professor', avatarColor: 'bg-green-700' },
  { id: 'u4', name: 'Ana Silva', role: 'Responsável Legal (Pedro)', roleKey: 'familia', avatarColor: 'bg-lime-700' }
];

export const INITIAL_STUDENTS = [
  {
    id: 's1',
    name: 'Pedro Henrique Silva',
    grade: '4º Ano',
    classRoom: 'Turma A',
    fullClass: '4º Ano A',
    shift: 'Matutino',
    supportLevel: 1,
    communication: 'Comunicação Verbal',
    avatarBg: '#D1FAE5',
    hairColor: '#5D4037',
    shirtColor: '#2E7D32',
    needsAndComm: [
      'Apoio para transições de atividades',
      'Uso de comunicação alternativa e ampliada (CAA) para rotinas',
      'Prefere instruções visuais, objetivas e diretas (evitar metáforas)'
    ],
    effectiveStrategies: [
      'Uso de rotina visual estruturada no canto da lousa',
      'Antecipação de mudanças de ambiente (aviso de 5 min antes)',
      'Intervalos curtos (3 min) para regulação sensorial',
      'Reforço positivo e incentivo com temas de astronomia'
    ],
    sensoryTriggers: [
      { id: 't1', label: 'Som alto', desc: 'Sensibilidade a ruídos intensos e sirenes; necessita de abafadores se necessário.' },
      { id: 't2', label: 'Mudança na rotina', desc: 'Alterações inesperadas de horário ou professor geram ansiedade; avisar previamente.' }
    ],
    healthAndCare: {
      dailyCare: 'Sem uso de medicação contínua no horário escolar.',
      crisisProtocol: 'Em caso de sobrecarga, encaminhar à sala de acolhimento/AEE com abafador auricular.',
      allergies: 'Nenhuma alergia alimentar registrada.',
      medicationPlan: 'Risperidona 0,5mg (Uso domiciliar noturno - 20h00).'
    },
    examAdaptations: [
      'Tempo estendido em 30% para avaliações escritas',
      'Enunciados fragmentados em tópicos objetivos com apoio visual',
      'Realização da prova em sala silenciosa com apoio do AEE quando solicitado'
    ],
    documents: [
      { id: 'd1', title: 'Laudo Médico Neurológico (CID 6A02)', date: '15/02/2026', type: 'Laudo Clínico', restricted: true },
      { id: 'd2', title: 'Plano Educacional Individualizado (PEI 2026)', date: '02/03/2026', type: 'Pedagógico', restricted: false },
      { id: 'd3', title: 'Termo de Consentimento LGPD Assinado', date: '10/02/2026', type: 'LGPD', restricted: true }
    ],
    inclusionScore: 86,
    overloadAlerts: 1
  },
  {
    id: 's2',
    name: 'Lucas Pereira',
    grade: '4º Ano',
    classRoom: 'Turma A',
    fullClass: '4º Ano A',
    shift: 'Matutino',
    supportLevel: 2,
    communication: 'Comunicação Mista (Verbal + PECS)',
    avatarBg: '#E0F2FE',
    hairColor: '#212121',
    shirtColor: '#1565C0',
    needsAndComm: [
      'Utiliza prancha PECS para expressar desconforto ou necessidades fisiológicas',
      'Necessita de mediação constante em atividades em grupo',
      'Hiperfoco em mapas e bandeiras de países'
    ],
    effectiveStrategies: [
      'Cartões visuais de "Pausa" e "Ajuda" fixados na carteira',
      'Divisão de tarefas matemáticas em blocos de 3 questões',
      'Assento próximo à porta e longe de janelas com reflexo direto'
    ],
    sensoryTriggers: [
      { id: 't3', label: 'Ambiente movimentado', desc: 'Agitação excessiva no pátio durante o recreio provoca desorganização.' },
      { id: 't4', label: 'Luz fluorescente forte', desc: 'Sensibilidade visual em dias muito claros.' }
    ],
    healthAndCare: {
      dailyCare: 'Administrar suplemento vitamínico às 10h00 conforme prescrição.',
      crisisProtocol: 'Evitar contenção física; oferecer caixa sensorial tátil e reduzir estímulos verbais.',
      allergies: 'Intolerância leve à lactose.',
      medicationPlan: 'Melatonina 3mg (Uso domiciliar) • Vitamina D (10h00 na escola).'
    },
    examAdaptations: [
      'Avaliação adaptada com múltipla escolha e pictogramas',
      'Leitura guiada dos enunciados pelo professor de apoio'
    ],
    documents: [
      { id: 'd4', title: 'Relatório Terapia Ocupacional (Integração Sensorial)', date: '18/04/2026', type: 'Terapêutico', restricted: true },
      { id: 'd5', title: 'PAEE - Atendimento Educacional Especializado', date: '05/03/2026', type: 'Pedagógico', restricted: false }
    ],
    inclusionScore: 79,
    overloadAlerts: 2
  },
  {
    id: 's3',
    name: 'Sofia Almeida',
    grade: '5º Ano',
    classRoom: 'Turma A',
    fullClass: '5º Ano A',
    shift: 'Vespertino',
    supportLevel: 1,
    communication: 'Comunicação Verbal Fluente',
    avatarBg: '#FCE7F3',
    hairColor: '#4E342E',
    shirtColor: '#6A1B9A',
    needsAndComm: [
      'Dificuldade na interpretação de ironias e expressões idiomáticas',
      'Excelente memória visual e habilidade em artes e leitura',
      'Ansiedade diante de apresentações orais para toda a turma'
    ],
    effectiveStrategies: [
      'Permitir entrega de trabalhos em formato de desenho ou texto escrito',
      'Monitoria colaborativa com colega de confiança da turma',
      'Checklists escritos na agenda para organização de materiais'
    ],
    sensoryTriggers: [
      { id: 't5', label: 'Texturas específicas', desc: 'Desconforto com cola líquida e giz de cera; preferir lápis de cor.' }
    ],
    healthAndCare: {
      dailyCare: 'Sem medicação no horário escolar.',
      crisisProtocol: 'Permitir ida à biblioteca por 10 minutos para leitura silenciosa.',
      allergies: 'Nenhuma.',
      medicationPlan: 'Sem medicação contínua.'
    },
    examAdaptations: [
      'Apresentação de seminários apenas para o professor ou em dupla',
      'Instruções escritas de forma literal'
    ],
    documents: [
      { id: 'd6', title: 'Avaliação Psicopedagógica Semestral', date: '10/08/2026', type: 'Pedagógico', restricted: false }
    ],
    inclusionScore: 91,
    overloadAlerts: 0
  },
  {
    id: 's4',
    name: 'Mateus Oliveira',
    grade: '4º Ano',
    classRoom: 'Turma B',
    fullClass: '4º Ano B',
    shift: 'Vespertino',
    supportLevel: 3,
    communication: 'Comunicação Alternativa (AAC Tablet)',
    avatarBg: '#FEF3C7',
    hairColor: '#3E2723',
    shirtColor: '#E65100',
    needsAndComm: [
      'Comunicação via aplicativo TD Snap no tablet institucional',
      'Necessita de suporte individualizado (Auxiliar de Sala) em todas as rotinas',
      'Seletividade alimentar rigorosa no horário do lanche'
    ],
    effectiveStrategies: [
      'Uso de cronograma visual com velcro na mesa',
      'Atividades concretas e manipuláveis de matemática e ciências',
      'Antecipação visual antes de qualquer deslocamento na escola'
    ],
    sensoryTriggers: [
      { id: 't6', label: 'Som alto', desc: 'Choro ou agitação motora com barulho de cadeiras arrastando.' },
      { id: 't7', label: 'Toque inesperado', desc: 'Sempre avisar verbalmente e visualmente antes de tocar no ombro.' }
    ],
    healthAndCare: {
      dailyCare: 'Acompanhar alimentação trazida de casa; verificar hidratação a cada 2h.',
      crisisProtocol: 'Acionar professora do AEE e conduzir ao espaço de autorregulação.',
      allergies: 'Alergia a corantes artificiais.',
      medicationPlan: 'Aripiprazol 2mg (07h30 em casa).'
    },
    examAdaptations: [
      'Avaliação diagnóstica prática com apoio de pictogramas e tablet AAC'
    ],
    documents: [
      { id: 'd7', title: 'Laudo Multidisciplinar Completo (CAPS)', date: '12/01/2026', type: 'Laudo Clínico', restricted: true },
      { id: 'd8', title: 'PEI Adaptado - Nível de Suporte 3', date: '01/03/2026', type: 'Pedagógico', restricted: false }
    ],
    inclusionScore: 80,
    overloadAlerts: 0
  }
];

export const INITIAL_QUICK_LOGS = [
  {
    id: 'ql1',
    studentId: 's1',
    studentName: 'Pedro Henrique Silva',
    types: ['Gatilho Sensorial'],
    observations: ['Som alto'],
    note: 'Sinal sonoro do intervalo tocou mais alto que o habitual; aluno colocou as mãos nos ouvidos e utilizou o abafador com apoio da inspetora.',
    location: 'Pátio',
    dateTime: '16/11/2026 • 15:20',
    author: 'Juliana Martins (Inspetora Escolar)'
  },
  {
    id: 'ql2',
    studentId: 's1',
    studentName: 'Pedro Henrique Silva',
    types: ['Comportamento Positivo'],
    observations: ['Mudança na rotina'],
    note: 'Mesmo com a aula de Educação Física transferida para a sala devido à chuva, aceitou bem após visualizar o cartão da rotina.',
    location: 'Sala 205',
    dateTime: '14/11/2026 • 10:15',
    author: 'Gabriel Santos (Professor)'
  },
  {
    id: 'ql3',
    studentId: 's2',
    studentName: 'Lucas Pereira',
    types: ['Ocorrência', 'Gatilho Sensorial'],
    observations: ['Ambiente muito movimentado'],
    note: 'Agitação na fila do refeitório; foi conduzido para mesa lateral mais tranquila e se regulou em 4 minutos.',
    location: 'Refeitório',
    dateTime: '13/11/2026 • 09:45',
    author: 'Juliana Martins (Inspetora Escolar)'
  }
];

export const INITIAL_CRISES = [
  {
    id: 'cr1',
    studentId: 's2',
    studentName: 'Lucas Pereira',
    location: 'Sala de Aula',
    date: '2026-11-15',
    startTime: '10:15',
    duration: '12 min',
    intensity: 'Moderada',
    description: 'Sobrecarga auditiva durante atividade em grupo com vozes elevadas e mudança repentina de dupla.',
    intervention: 'Oferecido abafador auricular, conduzido ao canto de leitura e aplicado cartão visual de respiração.',
    author: 'Mariana Costa'
  },
  {
    id: 'cr2',
    studentId: 's1',
    studentName: 'Pedro Henrique Silva',
    location: 'Pátio',
    date: '2026-11-10',
    startTime: '09:50',
    duration: '8 min',
    intensity: 'Leve',
    description: 'Inquietação motora após atraso de 10 minutos no início do recreio.',
    intervention: 'Explicação visual do novo horário no relógio e caminhada breve acompanhada.',
    author: 'Juliana Martins'
  }
];

export const INITIAL_TRANSITIONS = [
  {
    id: 'tr1',
    studentId: 's1',
    studentName: 'Pedro Henrique Silva',
    grade: '4º Ano',
    classRoom: 'Turma A',
    period: '2026',
    type: 'Mudança de Professor',
    previousProf: 'Laura M.',
    newProf: 'Gabriel S.',
    expectedDate: '25/11/2026',
    status: 'Em andamento',
    currentStep: 3,
    stepsDates: ['20/11/2026', '21/11/2026', 'Em curso', 'Pendente', 'Pendente'],
    receiptConfirmed: true,
    receiptConfirmedAt: '22/11/2026 às 14:30',
    socialStoryStatus: 'Disponível',
    socialStoryDate: '21/11/2026',
    scheduleStatus: 'Em elaboração',
    scheduleDate: '22/11/2026',
    socialStoryScenes: [
      { id: 1, title: 'Minha Turma do 4º Ano', text: 'Eu estudo na Sala 205 com meus colegas e gosto muito de aprender sobre planetas.', emoji: '🏫' },
      { id: 2, title: 'Uma Novidade Importante', text: 'A partir do dia 25/11, a Professora Laura vai cuidar de outra turma e o Professor Gabriel será nosso novo professor.', emoji: '👩‍🏫➡️👨‍🏫' },
      { id: 3, title: 'O que continua igual?', text: 'Minha carteira, meus amigos, meu abafador e minha rotina visual na lousa continuam exatamente iguais!', emoji: '🧩' },
      { id: 4, title: 'Conhecendo o Prof. Gabriel', text: 'O Prof. Gabriel já leu tudo sobre mim e também gosta de astronomia. Vai ser um ótimo dia!', emoji: '🚀' }
    ],
    timelineItems: [
      { id: 1, date: '21/11/2026', title: 'Leitura da História Social em casa e na sala AEE', location: 'Sala de Recursos / Casa', icon: '📖' },
      { id: 2, date: '23/11/2026', title: 'Visita guiada de 15 min do Prof. Gabriel na Sala 205', location: 'Sala 205', icon: '🤝' },
      { id: 3, date: '25/11/2026', title: 'Primeiro dia oficial com acolhimento estruturado', location: 'Sala 205', icon: '🌟' }
    ],
    pastTransitions: [
      { id: 'pt1', type: 'Mudança de Turma', year: '2025 • 2º Ano' },
      { id: 'pt2', type: 'Mudança de Professor', year: '2025 • 3º Ano' },
      { id: 'pt3', type: 'Mudança de Série', year: '2026 • 4º Ano' }
    ]
  },
  {
    id: 'tr2',
    studentId: 's2',
    studentName: 'Lucas Pereira',
    grade: '4º Ano',
    classRoom: 'Turma A',
    period: '2026',
    type: 'Mudança de Turno',
    previousProf: 'Turno Vespertino',
    newProf: 'Turno Matutino (Prof. Gabriel S.)',
    expectedDate: '02/12/2026',
    status: 'Programada',
    currentStep: 2,
    stepsDates: ['18/11/2026', '20/11/2026', 'Pendente', 'Pendente', 'Pendente'],
    receiptConfirmed: false,
    receiptConfirmedAt: null,
    socialStoryStatus: 'Em elaboração',
    socialStoryDate: '22/11/2026',
    scheduleStatus: 'Em elaboração',
    scheduleDate: '22/11/2026',
    socialStoryScenes: [
      { id: 1, title: 'Novo Horário da Escola', text: 'Em dezembro, vou estudar pela manhã, logo após tomar meu café da manhã.', emoji: '☀️' }
    ],
    timelineItems: [
      { id: 1, date: '28/11/2026', title: 'Reunião de alinhamento com família e AEE', location: 'Coordenação', icon: '📅' }
    ],
    pastTransitions: [
      { id: 'pt4', type: 'Mudança de Escola', year: '2025 • Ingresso' }
    ]
  },
  {
    id: 'tr3',
    studentId: 's3',
    studentName: 'Sofia Almeida',
    grade: '5º Ano',
    classRoom: 'Turma A',
    period: '2026',
    type: 'Mudança de Série',
    previousProf: '4º Ano B',
    newProf: '5º Ano A (Prof. Helena R.)',
    expectedDate: '10/02/2026',
    status: 'Concluída',
    currentStep: 5,
    stepsDates: ['01/02/2026', '03/02/2026', '06/02/2026', '08/02/2026', '10/02/2026'],
    receiptConfirmed: true,
    receiptConfirmedAt: '08/02/2026 às 09:15',
    socialStoryStatus: 'Disponível',
    socialStoryDate: '05/02/2026',
    scheduleStatus: 'Disponível',
    scheduleDate: '05/02/2026',
    socialStoryScenes: [],
    timelineItems: [],
    pastTransitions: [
      { id: 'pt5', type: 'Mudança de Série', year: '2026 • 5º Ano' }
    ]
  }
];

export const INITIAL_PEI_GOALS = [
  { id: 'g1', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'Português', objective: 'Ler e compreender textos curtos com apoio visual.', progress: 100, status: 'Alcançada', updatedAt: '18/11/2026' },
  { id: 'g2', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'Matemática', objective: 'Resolver operações de adição e subtração com material concreto.', progress: 75, status: 'Em andamento', updatedAt: '17/11/2026' },
  { id: 'g3', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'Ciências', objective: 'Identificar os seres vivos e não vivos e seus habitats.', progress: 50, status: 'Em revisão', updatedAt: '15/11/2026' },
  { id: 'g4', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'História', objective: 'Reconhecer fatos importantes do tempo passado e linha do tempo pessoal.', progress: 100, status: 'Alcançada', updatedAt: '12/11/2026' },
  { id: 'g5', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'Português', objective: 'Produzir frases estruturadas descrevendo sua rotina.', progress: 100, status: 'Alcançada', updatedAt: '10/11/2026' },
  { id: 'g6', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'Matemática', objective: 'Reconhecer figuras geométricas planas no cotidiano.', progress: 100, status: 'Alcançada', updatedAt: '08/11/2026' },
  { id: 'g7', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'Ciências', objective: 'Compreender os movimentos básicos do Sistema Solar (Hiperfoco).', progress: 100, status: 'Alcançada', updatedAt: '05/11/2026' },
  { id: 'g8', studentId: 's1', year: '2026', bimester: '4º Bimestre', subject: 'História', objective: 'Participar de roda de conversa sobre patrimônios culturais.', progress: 65, status: 'Em andamento', updatedAt: '03/11/2026' },
  { id: 'g9', studentId: 's2', year: '2026', bimester: '4º Bimestre', subject: 'Português', objective: 'Associar pictogramas PECS a palavras-chave do cotidiano.', progress: 100, status: 'Alcançada', updatedAt: '16/11/2026' },
  { id: 'g10', studentId: 's2', year: '2026', bimester: '4º Bimestre', subject: 'Matemática', objective: 'Contagem sequencial até 50 com blocos lógicos.', progress: 70, status: 'Em andamento', updatedAt: '14/11/2026' },
  { id: 'g11', studentId: 's3', year: '2026', bimester: '4º Bimestre', subject: 'Português', objective: 'Interpretar textos narrativos identificando personagens principais.', progress: 100, status: 'Alcançada', updatedAt: '19/11/2026' },
  { id: 'g12', studentId: 's4', year: '2026', bimester: '4º Bimestre', subject: 'Comunicação/AEE', objective: 'Solicitar água e pausa utilizando prancha digital AAC.', progress: 100, status: 'Alcançada', updatedAt: '18/11/2026' }
];

export const INITIAL_PEI_NOTES = [
  { id: 'n1', studentId: 's1', date: '18/11/2026', author: 'Profª Laura M.', text: 'Aluno apresentou boa evolução na leitura de textos curtos quando acompanhados de ilustrações.' },
  { id: 'n2', studentId: 's1', date: '14/11/2026', author: 'Prof. Gabriel S.', text: 'Ainda apresenta dificuldade em operações matemáticas com reserva; recomendamos uso contínuo do material dourado.' }
];

export const INITIAL_MESSAGES = [
  {
    id: 'm1',
    studentId: 's1',
    senderName: 'Prof. Gabriel Santos',
    senderRole: 'school',
    time: '14:30',
    text: 'Olá, Ana! O Pedro participou super bem da atividade de hoje. Ele usou a rotina visual de forma muito independente.',
    read: true
  },
  {
    id: 'm2',
    studentId: 's1',
    senderName: 'Ana Silva (Mãe)',
    senderRole: 'family',
    time: '14:35',
    text: 'Que notícia maravilhosa, Professor! Ficamos muito felizes em saber que ele está se adaptando tão bem.',
    read: true
  },
  {
    id: 'm3',
    studentId: 's1',
    senderName: 'Prof. Gabriel Santos',
    senderRole: 'school',
    time: '14:42',
    text: 'Com certeza! Seguiremos estimulando ele por aqui. Qualquer dúvida estou à disposição.',
    read: true
  }
];

export const INITIAL_THERAPISTS = [
  {
    id: 'th1',
    studentId: 's1',
    name: 'Dra. Maria Silva',
    specialty: 'Fonoaudiologia',
    register: 'CRFa 4-12890',
    clinic: 'Clínica Integrar Lagarto',
    authorized: true,
    lastAccess: '22/11/2026 às 14:20'
  },
  {
    id: 'th2',
    studentId: 's1',
    name: 'Dr. João Pereira',
    specialty: 'Psicologia',
    register: 'CRP 19/04512',
    clinic: 'Núcleo Desenvolvimento Infantil',
    authorized: true,
    lastAccess: '20/11/2026 às 09:45'
  }
];

export const INITIAL_MEETING = {
  title: 'Reunião Pedagógica • Individual',
  date: '28/11/2026',
  time: '14:00',
  location: 'Sala de Reuniões / Online (Google Meet)',
  participants: 'Mariana Costa (Coordenação), Prof. Gabriel Santos, Profª Laura Mendes (AEE), Ana Silva (Mãe) e Dra. Maria Silva (Fonoaudióloga)',
  agenda: 'Alinhamento da transição docente no 4º Ano A, validação das adaptações avaliativas do 4º Bimestre e continuidade do uso de rotina visual.',
  minutes: [
    '1. Apresentação formal do Prof. Gabriel Santos à família e revisão da Ficha-Resumo do Pedro Henrique.',
    '2. Mantido o uso de abafador auricular em momentos de ruído intenso no pátio e eventos escolares.',
    '3. Fonoaudióloga Dra. Maria Silva validou positivamente as pranchas de antecipação visual aplicadas em sala.',
    '4. Próximo acompanhamento agendado para o encerramento do bimestre.'
  ]
};

export const INITIAL_AUDIT_LOGS = [
  { id: 'al1', user: 'Mariana Costa (Coordenação)', action: 'Visualizou Prontuário Unificado & Laudo', target: 'Pedro Henrique Silva', dateTime: '22/11/2026 • 14:25' },
  { id: 'al2', user: 'Dra. Maria Silva (Fonoaudióloga)', action: 'Consultou Estratégias Eficazes (LGPD Autorizado)', target: 'Pedro Henrique Silva', dateTime: '22/11/2026 • 14:20' },
  { id: 'al3', user: 'Gabriel Santos (Professor)', action: 'Confirmou Ciência da Transição Escolar', target: 'Pedro Henrique Silva', dateTime: '22/11/2026 • 14:30' }
];
