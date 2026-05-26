import { Mail, Lock, LogIn } from "lucide-react";
import { useNavigate } from "react-router";
import { Button, Card, Input } from "../components/ui";

export function LoginScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
      {/* Header Gradient */}
      <div className="h-72 bg-gradient-to-b from-[#001f43] to-[#002C5F] rounded-b-[40px] flex items-center justify-center flex-col relative px-6 z-0">
        <h1 className="text-white text-4xl font-black tracking-tight mb-2">Águia Inova</h1>
        <p className="text-blue-200 text-sm font-medium">Transformando problemas em inovação</p>
      </div>

      {/* Login Card */}
      <div className="px-6 -mt-20 z-10">
        <Card className="p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#002C5F] mb-1">Acesse sua conta</h2>
            <p className="text-gray-500 text-sm">Entre com seu e-mail corporativo</p>
          </div>

          <div className="space-y-4 mb-8">
            <Input 
              type="email" 
              placeholder="E-mail corporativo" 
              icon={Mail} 
              defaultValue="colaborador@aguiabranca.com.br"
            />
            <Input 
              type="password" 
              placeholder="Senha" 
              icon={Lock} 
              defaultValue="••••••••"
            />
          </div>

          <Button 
            className="w-full shadow-lg shadow-[#FDCB2E]/30" 
            size="lg"
            onClick={() => navigate("/operator")}
          >
            <LogIn size={20} />
            Entrar
          </Button>

          {/* Quick Demo Switchers */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs text-center text-gray-400 mb-4 font-medium uppercase tracking-wider">Acesso Rápido (Demo)</p>
            <div className="flex flex-col gap-2">
              <Button variant="outline" size="sm" onClick={() => navigate("/operator")}>
                Perfil: Operador
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate("/manager")}>
                Perfil: Gestor
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate("/leader")}>
                Perfil: Liderança
              </Button>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="mt-auto p-6 text-center text-xs text-gray-400 font-medium pb-8">
        © 2026 Grupo Águia Branca
      </div>
    </div>
  );
}
