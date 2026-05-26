import { ArrowLeft, Mic, Send } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button, Card, Input, cn } from "../components/ui";

export function NewIdeaScreen() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [description, setDescription] = useState("");

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording && description === "") {
      // Mock typing effect for voice recording
      setTimeout(() => setDescription("Acho que deveríamos colocar uma cobertura na área de "), 1000);
      setTimeout(() => setDescription("Acho que deveríamos colocar uma cobertura na área de triagem porque em dias de chuva..."), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
      {/* Simple Header */}
      <div className="bg-[#002C5F] pt-14 pb-6 px-4 flex items-center gap-4 text-white">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Enviar Nova Ideia</h2>
      </div>

      <div className="flex-1 px-6 py-6 flex flex-col gap-6">
        <Card className="flex-1 flex flex-col p-6">
          <div className="mb-6">
            <label className="block text-sm font-bold text-[#002C5F] mb-2">Título resumido</label>
            <Input placeholder="Ex: Cobertura na Triagem" className="bg-white border-gray-300" />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="block text-sm font-bold text-[#002C5F] mb-2 flex justify-between items-center">
              <span>Descrição do problema ou ideia</span>
            </label>
            
            <div className="relative flex-1 min-h-[200px] mb-8">
              <textarea 
                className="w-full h-full bg-gray-50 border border-gray-200 rounded-2xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#002C5F]/20 focus:border-[#002C5F] text-gray-700"
                placeholder="Descreva o que está acontecendo e como podemos melhorar..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              
              {/* Giant Mic Button */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                <button
                  onClick={toggleRecording}
                  className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 border-4 border-white",
                    isRecording 
                      ? "bg-red-500 shadow-[0_0_40px_rgba(239,68,68,0.6)] scale-110 animate-pulse" 
                      : "bg-[#002C5F] hover:bg-[#001f43] hover:scale-105"
                  )}
                >
                  <Mic size={32} className={isRecording ? "animate-bounce" : ""} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center min-h-[24px]">
             {isRecording && <p className="text-sm text-red-500 font-medium animate-pulse">Gravando áudio... Toque para parar.</p>}
          </div>
        </Card>

        {/* Submit Button */}
        <Button size="lg" className="w-full shadow-lg gap-3" onClick={() => navigate(-1)}>
          <Send size={20} />
          Enviar para Gestão
        </Button>
      </div>
    </div>
  );
}
