import { LogOut, Search, Clock, CheckCircle, Rocket, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button, Card, Input, cn } from "../components/ui";

const PENDING_IDEAS = [
  { id: 1, author: "João S. (Motorista)", title: "Reorganização das docas", desc: "Mudar o fluxo de entrada para reduzir fila em 20%.", date: "Hoje, 09:30" },
  { id: 2, author: "Maria F. (Operadora)", title: "Novo EPI para chuva", desc: "As capas atuais rasgam fácil na operação externa.", date: "Ontem, 16:45" },
];

const ACTIVE_PROJECTS = [
  { id: 101, title: "Automação de Portaria", progress: 65, invest: "R$ 15.000", estReturn: "R$ 5k/mês" },
  { id: 102, title: "Iluminação Sustentável", progress: 30, invest: "R$ 8.500", estReturn: "R$ 2k/mês" },
];

export function ManagerHomeScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"pending" | "active">("pending");

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12 flex flex-col">
      {/* Header */}
      <div className="bg-[#002C5F] pt-14 pb-6 px-6 relative">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white text-2xl font-bold">Painel de Gestão</h2>
          <button onClick={() => navigate("/")} className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors">
            <LogOut size={20} />
          </button>
        </div>

        <Input 
          icon={Search} 
          placeholder="Buscar ideias ou projetos..." 
          className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 focus:bg-white/20 focus:border-white/30"
        />
      </div>

      {/* Tabs */}
      <div className="bg-white px-4 pt-2 shadow-sm mb-6 flex rounded-b-3xl">
        <button
          onClick={() => setActiveTab("pending")}
          className={cn(
            "flex-1 py-4 text-sm font-bold border-b-4 transition-colors flex items-center justify-center gap-2",
            activeTab === "pending" ? "border-[#FDCB2E] text-[#002C5F]" : "border-transparent text-gray-400"
          )}
        >
          <Clock size={18} />
          Ideias Pendentes
          {activeTab === "pending" && <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full ml-1">{PENDING_IDEAS.length}</span>}
        </button>
        <button
          onClick={() => setActiveTab("active")}
          className={cn(
            "flex-1 py-4 text-sm font-bold border-b-4 transition-colors flex items-center justify-center gap-2",
            activeTab === "active" ? "border-[#FDCB2E] text-[#002C5F]" : "border-transparent text-gray-400"
          )}
        >
          <Rocket size={18} />
          Projetos Ativos
        </button>
      </div>

      {/* Content Area */}
      <div className="px-6 flex-1">
        {activeTab === "pending" ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {PENDING_IDEAS.map((idea) => (
              <Card key={idea.id} className="p-5 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-[#002C5F] text-lg leading-tight mb-1">{idea.title}</h4>
                    <p className="text-xs text-gray-400 font-medium">{idea.author} • {idea.date}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{idea.desc}</p>
                <div className="mt-2 flex gap-3">
                  <Button variant="outline" className="flex-1 py-2 text-sm border-gray-200 text-gray-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50">
                    Recusar
                  </Button>
                  <Button className="flex-1 py-2 text-sm">
                    <CheckCircle size={16} /> Avaliar
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {ACTIVE_PROJECTS.map((project) => (
              <Card key={project.id} className="p-5">
                <h4 className="font-bold text-[#002C5F] text-lg mb-4">{project.title}</h4>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-gray-500">Progresso</span>
                    <span className="text-[#002C5F]">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-green-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-gray-100 mt-2">
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 font-medium mb-1">Investimento</p>
                    <p className="font-bold text-[#002C5F]">{project.invest}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 font-medium mb-1 flex items-center gap-1">
                      <TrendingUp size={12} className="text-green-500" /> Retorno Est.
                    </p>
                    <p className="font-bold text-green-600">{project.estReturn}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
