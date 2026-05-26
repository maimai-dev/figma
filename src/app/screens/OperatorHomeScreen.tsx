import { Lightbulb, Plus, ChevronRight, LogOut } from "lucide-react";
import { useNavigate } from "react-router";
import { Badge, Button, Card } from "../components/ui";

const IDEAS = [
  { id: 1, title: "Reorganização das docas", desc: "Mudar o fluxo de entrada para reduzir fila.", status: "approved" as const },
  { id: 2, title: "Novo EPI para chuva", desc: "As capas atuais rasgam fácil na operação externa.", status: "pending" as const },
  { id: 3, title: "Iluminação do Pátio Sul", desc: "Adicionar refletores no fundo do pátio.", status: "pending" as const },
];

export function OperatorHomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-24">
      {/* Header */}
      <div className="bg-[#002C5F] pt-14 pb-24 px-6 rounded-b-[40px] relative">
        <div className="flex justify-between items-center mb-2">
          <div>
            <p className="text-blue-200 text-sm font-medium">Bom dia,</p>
            <h2 className="text-white text-2xl font-bold">Colaborador</h2>
          </div>
          <button onClick={() => navigate("/")} className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {/* Strategic Guideline Overlapping Card */}
      <div className="px-6 -mt-14 relative z-10">
        <Card className="flex items-center gap-4 bg-gradient-to-r from-white to-blue-50 border border-blue-100">
          <div className="bg-[#FDCB2E]/20 p-4 rounded-2xl shrink-0">
            <Lightbulb className="text-amber-500" size={28} />
          </div>
          <div>
            <h3 className="font-bold text-[#002C5F] text-sm uppercase tracking-wide">Foco do Mês</h3>
            <p className="text-gray-700 font-semibold text-lg leading-tight mt-0.5">Reduzir ociosidade no pátio</p>
          </div>
        </Card>
      </div>

      {/* Ideas List */}
      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#002C5F]">Suas Ideias</h3>
          <span className="text-sm font-medium text-gray-500">{IDEAS.length} registradas</span>
        </div>

        <div className="space-y-4">
          {IDEAS.map((idea) => (
            <Card key={idea.id} className="p-4 flex flex-col gap-3 active:scale-[0.98] transition-transform cursor-pointer">
              <div className="flex justify-between items-start gap-2">
                <h4 className="font-bold text-[#002C5F] text-lg leading-tight">{idea.title}</h4>
                <ChevronRight className="text-gray-400 shrink-0 mt-0.5" size={20} />
              </div>
              <p className="text-gray-500 text-sm line-clamp-2">{idea.desc}</p>
              <div className="mt-1">
                <Badge status={idea.status}>
                  {idea.status === 'approved' ? 'Aprovada' : 'Em Avaliação'}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 w-full max-w-md px-6 flex justify-end pointer-events-none">
        <div className="pointer-events-auto">
          <Button 
            className="shadow-[0_8px_30px_rgba(253,203,46,0.4)] px-6 py-4 rounded-full gap-2 text-lg"
            onClick={() => navigate("/operator/new")}
          >
            <Plus size={24} strokeWidth={3} />
            Nova Ideia
          </Button>
        </div>
      </div>
    </div>
  );
}
