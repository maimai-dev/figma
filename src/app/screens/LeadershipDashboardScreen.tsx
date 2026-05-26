import { LogOut, Target, TrendingUp, FolderKanban, Activity } from "lucide-react";
import { useNavigate } from "react-router";
import { Card } from "../components/ui";

const ACTIVE_GUIDELINES = [
  { id: 1, title: "Reduzir ociosidade no pátio", status: "Em Andamento", projects: 3 },
  { id: 2, title: "Sustentabilidade nas rotas", status: "Nova", projects: 1 },
  { id: 3, title: "Aumentar segurança de frota", status: "Crítica", projects: 5 },
];

export function LeadershipDashboardScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12 flex flex-col">
      {/* Big Header for Dashboard */}
      <div className="bg-[#002C5F] pt-14 pb-32 px-6 rounded-b-[40px] relative">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-white text-2xl font-bold">Visão Estratégica</h2>
            <p className="text-blue-200 text-sm mt-1">Resultados de Inovação</p>
          </div>
          <button onClick={() => navigate("/")} className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {/* KPI Cards row - Overlapping Header */}
      <div className="px-4 -mt-24 relative z-10">
        <div className="flex gap-3 overflow-x-auto pb-4 snap-x hide-scrollbar">
          
          <Card className="min-w-[140px] snap-center flex-1 py-6 px-4 flex flex-col items-center text-center justify-center border border-white">
            <div className="bg-green-50 p-2 rounded-full mb-3">
              <TrendingUp className="text-green-600" size={24} />
            </div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">ROI Médio</p>
            <p className="text-3xl font-black text-[#FDCB2E]">85%</p>
          </Card>

          <Card className="min-w-[140px] snap-center flex-1 py-6 px-4 flex flex-col items-center text-center justify-center border border-white">
            <div className="bg-blue-50 p-2 rounded-full mb-3">
              <FolderKanban className="text-[#002C5F]" size={24} />
            </div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Proj. Ativos</p>
            <p className="text-3xl font-black text-[#FDCB2E]">12</p>
          </Card>

          <Card className="min-w-[140px] snap-center flex-1 py-6 px-4 flex flex-col items-center text-center justify-center border border-white">
            <div className="bg-amber-50 p-2 rounded-full mb-3">
              <Activity className="text-amber-500" size={24} />
            </div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Economia</p>
            <p className="text-3xl font-black text-[#FDCB2E]">R$ 45k</p>
          </Card>

        </div>
      </div>

      {/* Guidelines List */}
      <div className="px-6 mt-4">
        <div className="flex items-center gap-2 mb-6">
          <Target className="text-[#002C5F]" size={24} />
          <h3 className="text-xl font-bold text-[#002C5F]">Diretrizes Ativas</h3>
        </div>

        <div className="space-y-4">
          {ACTIVE_GUIDELINES.map((guideline) => (
            <div key={guideline.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-gray-800 text-[15px] mb-1">{guideline.title}</h4>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#002C5F] bg-blue-50 px-2 py-0.5 rounded-md">
                    {guideline.projects} projetos
                  </span>
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
                    {guideline.status}
                  </span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
