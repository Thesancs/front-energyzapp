"use client";

import { useState } from "react";
import { 
  User, 
  Settings2, 
  Bell, 
  ShieldCheck, 
  CreditCard, 
  Save,
  ChevronRight,
  UserCircle,
  Mail,
  Smartphone,
  Globe,
  Lock,
  Eye,
  Zap,
  Bot
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const categories = [
  { id: "profile", label: "Meu Perfil", icon: UserCircle, desc: "Informações pessoais e de contato" },
  { id: "ai", label: "Personalização da IA", icon: Bot, desc: "Ajuste o tom e comportamento da sua IA" },
  { id: "security", label: "Segurança", icon: Lock, desc: "Senha e autenticação de dois fatores" },
  { id: "notifications", label: "Notificações", icon: Bell, desc: "Configurações de alertas e avisos" },
  { id: "billing", label: "Assinatura e Faturamento", icon: CreditCard, desc: "Gerencie seu plano e pagamentos" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  return (
    <div className="p-8 space-y-10 max-w-[1400px] mx-auto pb-20 font-sans">
      <header>
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Configurações <span className="text-[#8892B0] font-light">do Sistema</span>
        </h1>
        <p className="text-[#8892B0] mt-2">Gerencie sua conta, preferências e configurações da IA em um só lugar.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar Mini */}
        <div className="lg:col-span-4 space-y-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={cn(
                "w-full flex items-center gap-4 p-5 rounded-3xl border transition-all text-left group",
                activeTab === cat.id
                  ? "bg-accent/10 border-accent/20 text-white shadow-[0_0_20px_rgba(0,255,163,0.05)]"
                  : "bg-white/[0.02] border-white/5 text-[#8892B0] hover:bg-white/[0.05] hover:border-white/10"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center border transition-all",
                activeTab === cat.id ? "bg-accent border-accent text-black" : "bg-white/5 border-white/10 group-hover:border-white/20"
              )}>
                <cat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="block font-bold text-base">{cat.label}</span>
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">{cat.desc}</span>
              </div>
              <ChevronRight className={cn(
                "w-5 h-5 transition-transform",
                activeTab === cat.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
              )} />
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card border border-white/5 rounded-[40px] p-10 lg:p-12 relative overflow-hidden"
          >
            {activeTab === "profile" && (
              <div className="space-y-10">
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-[32px] bg-accent/20 border-2 border-accent/30 flex items-center justify-center overflow-hidden">
                      <User className="w-10 h-10 text-accent" />
                    </div>
                    <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white text-black rounded-2xl flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                      <Save className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Suas Informações</h3>
                    <p className="text-[#8892B0] text-sm">Altere seu avatar e dados básicos.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#8892B0] uppercase tracking-widest px-1">Nome Completo</label>
                    <div className="relative">
                      <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                      <input 
                        type="text" 
                        defaultValue="Admin Energy Zap"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:border-accent/40 focus:bg-white/[0.05] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#8892B0] uppercase tracking-widest px-1">E-mail Corporativo</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                      <input 
                        type="email" 
                        defaultValue="contato@energyzap.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:border-accent/40 focus:bg-white/[0.05] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#8892B0] uppercase tracking-widest px-1">WhatsApp</label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                      <input 
                        type="text" 
                        defaultValue="+55 11 99999-9999"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:border-accent/40 focus:bg-white/[0.05] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#8892B0] uppercase tracking-widest px-1">Domínio Associado</label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                      <input 
                        type="text" 
                        defaultValue="app.energyzap.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:border-accent/40 focus:bg-white/[0.05] transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ai" && (
              <div className="space-y-10">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[28px] bg-accent/20 border-2 border-accent/30 flex items-center justify-center">
                    <Bot className="w-10 h-10 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Configuração Global da IA</h3>
                    <p className="text-[#8892B0] text-sm">Defina o comportamento padrão para todos os seus agentes.</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end px-1">
                      <label className="text-xs font-bold text-[#8892B0] uppercase tracking-widest">Tom de Voz</label>
                      <span className="text-accent text-xs font-bold">Profissional & Amigável</span>
                    </div>
                    <input type="range" className="w-full accent-accent h-2 bg-white/5 rounded-full appearance-none cursor-pointer" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#8892B0] uppercase tracking-widest px-1">Prompt de Instrução Global</label>
                    <textarea 
                      rows={4}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-6 py-4 text-white outline-none focus:border-accent/40 focus:bg-white/[0.05] transition-all resize-none"
                      placeholder="Ex: Você é um assistente comercial da Energy Zap. Seja sempre sucinto e foque na conversão..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 text-left hover:bg-white/[0.05] transition-all">
                      <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                        <Zap className="w-5 h-5 text-accent" />
                      </div>
                      <span className="block font-bold text-white text-sm">Modo de Resposta Rápida</span>
                      <p className="text-[10px] text-[#8892B0] mt-1">Prioriza velocidade sobre detalhes</p>
                    </button>
                    <button className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 text-left hover:bg-white/[0.05] transition-all border-accent/30 bg-accent/5">
                      <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center mb-4">
                        <Eye className="w-5 h-5 text-black" />
                      </div>
                      <span className="block font-bold text-white text-sm">Supervisão Humana</span>
                      <p className="text-[10px] text-accent mt-1">Sempre pede aprovação em vendas</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Outras abas podem ser implementadas conforme necessário */}
            {activeTab !== "profile" && activeTab !== "ai" && (
              <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  {(() => {
                    const CurrentIcon = categories.find(c => c.id === activeTab)?.icon || Settings2;
                    return <CurrentIcon className="w-8 h-8 text-[#8892B0]" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Em Desenvolvimento</h3>
                  <p className="text-[#8892B0] text-sm max-w-xs">
                    As configurações de {categories.find(c => c.id === activeTab)?.label} estarão disponíveis na próxima versão.
                  </p>
                </div>
              </div>
            )}

            {/* Footer de Ação */}
            <div className="mt-12 pt-8 border-t border-white/5 flex justify-end gap-4">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className={cn(
                  "flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm transition-all",
                  isSaving 
                    ? "bg-accent/20 text-accent cursor-not-allowed" 
                    : "bg-accent text-black hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,255,163,0.3)]"
                )}
              >
                {isSaving ? (
                  <>
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full"
                    />
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Salvar Alterações
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
