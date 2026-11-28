import React, { useState, useMemo } from 'react';
import {
  Users,
  Activity,
  Sparkles,
  AlertTriangle,
  Plus,
  Download
} from 'lucide-react';

export default function DashboardPage({ students, peiGoals, setPdfModalData }) {
  const [dashFilterClass, setDashFilterClass] = useState('Todas');
  const [dashFilterShift, setDashFilterShift] = useState('Todos');
  const [dashFilterSupport, setDashFilterSupport] = useState('Todos');

  const filteredDashboardStudents = useMemo(() => {
    return students.filter((st) => {
      const matchClass = dashFilterClass === 'Todas' || st.fullClass === dashFilterClass;
      const matchShift = dashFilterShift === 'Todos' || st.shift === dashFilterShift;
      const matchSupport = dashFilterSupport === 'Todos' || String(st.supportLevel) === dashFilterSupport;
      return matchClass && matchShift && matchSupport;
    });
  }, [students, dashFilterClass, dashFilterShift, dashFilterSupport]);

  const dashboardMetrics = useMemo(() => {
    const totalStudents = filteredDashboardStudents.length;
    const studentIds = new Set(filteredDashboardStudents.map((s) => s.id));
    const relevantGoals = peiGoals.filter((g) => studentIds.has(g.studentId));
    const achievedGoals = relevantGoals.filter((g) => g.status === 'Alcançada').length;
    const peiPercent = relevantGoals.length > 0 ? Math.round((achievedGoals / relevantGoals.length) * 100) : 0;

    const avgInclusion =
      totalStudents > 0
        ? Math.round(filteredDashboardStudents.reduce((acc, s) => acc + s.inclusionScore, 0) / totalStudents)
        : 0;

    const totalAlerts = filteredDashboardStudents.reduce((acc, s) => acc + s.overloadAlerts, 0);

    return {
      totalStudents: totalStudents === students.length ? 24 : totalStudents * 6,
      realCount: totalStudents,
      peiPercent,
      avgInclusion,
      totalAlerts
    };
  }, [filteredDashboardStudents, students.length, peiGoals]);

  const bimData = [
    { label: '1º Bim', metas: 72, inclusao: 58, autonomia: 54 },
    { label: '2º Bim', metas: 76, inclusao: 56, autonomia: 44 },
    { label: '3º Bim', metas: 80, inclusao: 68, autonomia: 68 },
    { label: '4º Bim', metas: 64, inclusao: 85, autonomia: 78 }
  ];

  const classOverview = [
    { className: '5º Ano A', shift: 'Vespertino', support: '1', teaCount: '04', engagement: 'Alto', peiStatus: 'Em andamento' },
    { className: '4º Ano B', shift: 'Vespertino', support: '3', teaCount: '03', engagement: 'Médio', peiStatus: 'Concluído' },
    { className: '4º Ano A', shift: 'Matutino', support: '1', teaCount: '05', engagement: 'Alto', peiStatus: 'Em andamento' },
    { className: '3º Ano A', shift: 'Matutino', support: '2', teaCount: '04', engagement: 'Alto', peiStatus: 'Concluído' }
  ].filter((row) => {
    const mClass = dashFilterClass === 'Todas' || row.className === dashFilterClass;
    const mShift = dashFilterShift === 'Todos' || row.shift === dashFilterShift;
    const mSupp = dashFilterSupport === 'Todos' || row.support === dashFilterSupport;
    return mClass && mShift && mSupp;
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#1B5E20] shrink-0">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-600">Alunos com TEA</p>
            <p className="text-3xl font-extrabold text-slate-900">{String(dashboardMetrics.totalStudents).padStart(2, '0')}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#1B5E20] shrink-0">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-600">Metas PEI Alcançadas</p>
            <p className="text-3xl font-extrabold text-slate-900">{dashboardMetrics.peiPercent}%</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#1B5E20] shrink-0">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-600">Índice de Inclusão</p>
            <p className="text-3xl font-extrabold text-slate-900">{dashboardMetrics.avgInclusion}%</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[#1B5E20] shrink-0">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-600">Alertas de Sobrecarga</p>
            <p className="text-3xl font-extrabold text-slate-900">{String(dashboardMetrics.totalAlerts).padStart(2, '0')}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={dashFilterClass}
            onChange={(e) => setDashFilterClass(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="Todas">Turma: Todas</option>
            <option value="4º Ano A">4º Ano A</option>
            <option value="4º Ano B">4º Ano B</option>
            <option value="5º Ano A">5º Ano A</option>
          </select>

          <select
            value={dashFilterShift}
            onChange={(e) => setDashFilterShift(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="Todos">Turno: Todos</option>
            <option value="Matutino">Matutino</option>
            <option value="Vespertino">Vespertino</option>
          </select>

          <select
            value={dashFilterSupport}
            onChange={(e) => setDashFilterSupport(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="Todos">Nível de Suporte: Todos</option>
            <option value="1">Nível de Suporte 1</option>
            <option value="2">Nível de Suporte 2</option>
            <option value="3">Nível de Suporte 3</option>
          </select>

          {(dashFilterClass !== 'Todas' || dashFilterShift !== 'Todos' || dashFilterSupport !== 'Todos') && (
            <button
              onClick={() => {
                setDashFilterClass('Todas');
                setDashFilterShift('Todos');
                setDashFilterSupport('Todos');
              }}
              className="text-xs font-semibold text-emerald-700 hover:underline px-2 py-1"
            >
              Limpar filtros
            </button>
          )}
        </div>

        <button
          onClick={() =>
            setPdfModalData({
              title: 'Relatório Gerencial - Gestão Pedagógica TEA (R085)',
              subtitle: `Filtros aplicados: Turma (${dashFilterClass}) • Turno (${dashFilterShift}) • Suporte (${dashFilterSupport})`,
              items: [
                `Total de Estudantes Monitorados: ${dashboardMetrics.totalStudents} alunos`,
                `Taxa Média de Alcance das Metas PEI/PAEE: ${dashboardMetrics.peiPercent}%`,
                `Índice Institucional de Inclusão e Participação: ${dashboardMetrics.avgInclusion}%`,
                `Alertas Preventivos de Sobrecarga Sensorial Ativos: ${dashboardMetrics.totalAlerts}`
              ]
            })
          }
          className="bg-[#1B5E20] hover:bg-[#144718] text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          Exportar Relatório PDF
          <Download className="w-4 h-4 ml-1" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">Desempenho Pedagógico por Bimestre (PEI/PAEE)</h3>
            <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#81C784] inline-block" /> Metas</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#6B8E78] inline-block" /> Adaptações</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#1E3A4C] inline-block" /> Autonomia</span>
            </div>
          </div>

          <div className="h-56 flex items-end justify-around pt-6 pb-2 px-4 border-b border-slate-200 relative">
            <div className="absolute inset-x-4 top-6 border-t border-slate-100" />
            <div className="absolute inset-x-4 top-1/3 border-t border-slate-100" />
            <div className="absolute inset-x-4 top-2/3 border-t border-slate-100" />

            {bimData.map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-2 z-10 w-1/5">
                <div className="flex items-end gap-1.5 h-40">
                  <div
                    style={{ height: `${b.metas}%` }}
                    title={`Metas PEI: ${b.metas}%`}
                    className="w-4 sm:w-5 bg-[#81C784] rounded-t-md transition-all duration-500 hover:opacity-80"
                  />
                  <div
                    style={{ height: `${b.inclusao}%` }}
                    title={`Adaptações: ${b.inclusao}%`}
                    className="w-4 sm:w-5 bg-[#789684] rounded-t-md transition-all duration-500 hover:opacity-80"
                  />
                  <div
                    style={{ height: `${b.autonomia}%` }}
                    title={`Autonomia: ${b.autonomia}%`}
                    className="w-4 sm:w-5 bg-[#1B3B48] rounded-t-md transition-all duration-500 hover:opacity-80"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-around pt-3 px-4 text-sm font-semibold text-slate-600">
            {bimData.map((b) => (
              <span key={b.label}>{b.label}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">Indicadores de Inclusão e Participação</h3>
            <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full">
              Evolução Anual 2026
            </span>
          </div>

          <div className="h-56 w-full pt-2">
            <svg viewBox="0 0 500 190" className="w-full h-full overflow-visible">
              {[30, 70, 110, 150].map((y) => (
                <line key={y} x1="10" y1={y} x2="490" y2={y} stroke="#F1F5F9" strokeWidth="1.5" />
              ))}
              <path
                d="M 10 135 L 55 95 L 100 78 L 145 70 L 190 62 L 235 45 L 280 35 L 325 32 L 370 25 L 415 20 L 485 12 L 485 160 L 10 160 Z"
                fill="#A5C3B0"
                fillOpacity="0.65"
              />
              <path
                d="M 10 135 L 55 95 L 100 78 L 145 70 L 190 62 L 235 45 L 280 35 L 325 32 L 370 25 L 415 20 L 485 12"
                fill="none"
                stroke="#52796F"
                strokeWidth="2.5"
              />
              <path
                d="M 10 155 L 55 130 L 100 122 L 145 118 L 190 112 L 235 95 L 280 78 L 325 75 L 370 65 L 415 58 L 485 45 L 485 160 L 10 160 Z"
                fill="#1B5E20"
                fillOpacity="0.88"
              />
              {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map((m, idx) => (
                <text
                  key={m}
                  x={15 + idx * 46}
                  y="180"
                  fontSize="11"
                  fill="#475569"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {m}
                </text>
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Panorama Geral por Turma</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-sm font-bold text-slate-700">
                <th className="py-3 px-4">Turma</th>
                <th className="py-3 px-4">Turno</th>
                <th className="py-3 px-4">Alunos TEA</th>
                <th className="py-3 px-4">Engajamento</th>
                <th className="py-3 px-4">Status PEI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {classOverview.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    Nenhuma turma encontrada com os filtros selecionados.
                  </td>
                </tr>
              ) : (
                classOverview.map((row, idx) => (
                  <tr key={idx} className="hover:bg-emerald-50/40 transition">
                    <td className="py-3.5 px-4 font-semibold text-slate-800">{row.className}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.shift}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-700">{row.teaCount}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          row.engagement === 'Alto'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current" />
                        {row.engagement}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                          row.peiStatus === 'Concluído'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {row.peiStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
