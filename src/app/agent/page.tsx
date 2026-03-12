"use client";

import { 
  Bot, 
  ChevronDown, 
  Zap, 
  MessageSquare, 
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Plus,
  MoreVertical,
  Settings2,
  LayoutGrid
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const availableAgents = [
  { id: "vendas-01", name: "Agente de Vendas Principal", type: "Vendas", active: true },
  { id: "suporte-01", name: "Agente de Suporte", type: "Suporte", active: false },
];

export default function AgentPage() {
  const [selectedAgent, setSelectedAgent] = useState(availableAgents[0]);
  const [personality, setPersonality] = useState("vendas");

  return (
    <div className="p-8 space-y-8 max-w-[1200px] mx-auto pb-20">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            Gestão de <span className="text-accent">Agentes IA</span>
          </h1>
          <p className="text-[#8892B0] text-sm mt-1">Configure e gerencie múltiplos agentes para diferentes funções comerciais.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold text-white hover:bg-white/10 transition-all">
            <LayoutGrid className="w-4 h-4" />
            Visão Geral
          </button>
          <button className="flex items-center gap-2 bg-accent text-black px-6 py-2.5 rounded-2xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-accent/20">
            <Plus className="w-4 h-4" />
            Novo Agente
          </button>
        </div>
      </header>

      {/* Agent Selector Bar */}
      <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
        {availableAgents.map((agent) => (
          <button
            key={agent.id}
            onClick={() => setSelectedAgent(agent)}
            className={cn(
              "flex items-center gap-4 px-6 py-4 rounded-[24px] border transition-all shrink-0 min-w-[240px] text-left relative overflow-hidden group",
              selectedAgent.id === agent.id 
                ? "bg-accent/10 border-accent/40 shadow-lg shadow-accent/5" 
                : "bg-card border-white/5 hover:border-white/20 text-[#8892B0]"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center border transition-colors",
              selectedAgent.id === agent.id ? "bg-accent border-accent text-black" : "bg-white/5 border-white/10"
            )}>
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className={cn("text-xs font-bold uppercase tracking-wider mb-0.5", selectedAgent.id === agent.id ? "text-accent" : "text-[#8892B0]")}>
                {agent.type}
              </p>
              <h4 className={cn("text-sm font-bold truncate", selectedAgent.id === agent.id ? "text-white" : "group-hover:text-white")}>
                {agent.name}
              </h4>
            </div>
            {agent.active && selectedAgent.id !== agent.id && (
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            )}
            {selectedAgent.id === agent.id && (
              <motion.div layoutId="active-pill" className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-accent text-black text-[8px] font-black italic">
                ATIVO
              </motion.div>
            )}
          </button>
        ))}
        
        {/* Placeholder for Plan Limit / Upgrade */}
        <div className="flex items-center gap-4 px-6 py-4 rounded-[24px] border border-dashed border-white/10 bg-white/[0.01] shrink-0 min-w-[240px] opacity-40 grayscale group cursor-help transition-all hover:opacity-60">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 border border-white/10">
            <Plus className="w-5 h-5 text-white/40" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-none mb-1">Limite do Plano</p>
            <p className="text-xs font-bold text-white/60">Upgrade para liberar +5</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Config Card */}
        <div className="xl:col-span-2 bg-card border border-white/5 rounded-[40px] p-8 md:p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
          
          <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <Settings2 className="w-5 h-5 text-accent" />
              Configuração: {selectedAgent.name}
            </h3>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-accent text-[10px] font-bold">PLANO PRO</span>
              <button className="p-2 hover:bg-white/5 rounded-lg text-[#8892B0]"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="space-y-10 group">
            {/* Instance ID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-white/70 ml-1">ID da Instância</label>
                <div className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-[#8892B0] text-sm font-mono flex items-center justify-between">
                  <span>{selectedAgent.id}-infra</span>
                  <div className="flex items-center gap-2 text-accent/60 text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 className="w-3 h-3" /> ATIVO
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-white/70 ml-1">Personalidade Base</label>
                <div className="relative">
                  <select 
                    value={personality}
                    onChange={(e) => setPersonality(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm appearance-none outline-none focus:border-accent/40 focus:bg-accent/5 transition-all cursor-pointer"
                  >
                    <option value="vendas">Vendas (Foco em fechamento e conversão)</option>
                    <option value="suporte">Suporte (Foco em resolução de dúvidas)</option>
                    <option value="hibrido">Híbrido (Mix de vendas e auxílio ao cliente)</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8892B0] pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="space-y-3">
              <div className="flex items-center justify-between ml-1">
                <label className="text-sm font-bold text-white/70">Prompt Master de Instruções</label>
                <div className="text-[10px] text-accent/60 font-medium tracking-tighter uppercase font-mono">INFRASTRUCTURE V2.1</div>
              </div>
              <textarea 
                rows={10}
                className="w-full bg-black/40 border border-white/10 rounded-[32px] px-8 py-8 text-white text-sm outline-none resize-none leading-relaxed focus:border-accent/40 focus:bg-accent/5 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] scrollbar-hide"
                defaultValue={`Você é o ${selectedAgent.name}. Especialista em conduzir conversas de alto impacto.
                
Tom: animada, FELIZ, energia ALTA, alegre, confiante. Profissional e leve.
Mensagens curtas, humanas, diretas. Use exclamações naturalmente.
Nunca diga que é IA/robô/assistente virtual.

Seu objetivo é: Entender a dor do cliente, qualificar o lead e conduzir para o link de pagamento ou agendamento de reunião.`}
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 relative z-10">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 h-16 bg-accent text-black font-bold rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(0,255,163,0.3)] group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Zap className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Deploy & Treinar Agente</span>
              </motion.button>
              
              <button className="h-16 px-10 rounded-2xl border border-white/10 text-white font-bold text-sm hover:bg-white/5 transition-all">
                Salvar Rascunho
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Info & Knowledge */}
        <div className="space-y-6">
          <div className="bg-card border border-white/5 rounded-[40px] p-8 flex flex-col items-center justify-center text-center space-y-6 shadow-xl">
            <div className="w-20 h-20 bg-accent/10 rounded-[24px] flex items-center justify-center border border-accent/20 mb-2 relative group cursor-pointer hover:bg-accent/20 transition-all">
              <MessageSquare className="w-10 h-10 text-accent" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center text-black text-[10px] font-black group-hover:scale-110 transition-transform">12</div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Base de Conhecimento</h3>
              <p className="text-[#8892B0] text-sm mt-2 leading-relaxed">
                {selectedAgent.name} tem acesso a 12 documentos de contexto.
              </p>
            </div>
            <button className="w-full py-4 rounded-2xl bg-white/5 text-white text-xs font-bold border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              Gestão de Conteúdo
            </button>
          </div>

          <div className="bg-gradient-to-br from-accent/10 to-transparent border border-accent/20 rounded-[40px] p-8">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-accent" />
              Segurança do Agente
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8892B0]">Filtro de Conteúdo</span>
                <div className="w-8 h-4 bg-accent rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-black rounded-full" /></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8892B0]">Identificação de Fraude</span>
                <div className="w-8 h-4 bg-accent rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-black rounded-full" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
