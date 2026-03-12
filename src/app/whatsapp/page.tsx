"use client";

import { 
  Smartphone, 
  RotateCw, 
  LogOut, 
  RefreshCcw,
  QrCode as QrIcon,
  CheckCircle2,
  Clock,
  ShieldCheck
} from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppPage() {
  return (
    <div className="p-8 space-y-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          Conexão <span className="text-[#8892B0] font-light">WhatsApp</span>
        </h1>
        <p className="text-[#8892B0] text-sm mt-1">Gerencie a instância do WhatsApp que alimenta sua infraestrutura comercial.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Connection Status Card */}
        <div className="bg-card border border-white/5 rounded-[32px] p-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center border border-accent/20">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Status da Conexão</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#00FFA3]" />
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Conectado</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="p-3 rounded-xl bg-white/5 text-[#8892B0] hover:text-white transition-all border border-transparent hover:border-white/10" title="Atualizar">
                <RotateCw className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-xl bg-white/5 text-[#8892B0] hover:text-red-400 transition-all border border-transparent hover:border-red-400/20" title="Desconectar">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/5">
            <div className="flex justify-between items-center text-sm py-2">
              <span className="text-[#8892B0]">Provider</span>
              <span className="text-white font-mono text-xs bg-white/5 px-3 py-1 rounded-lg">zap-2-baileys</span>
            </div>
            <div className="flex justify-between items-center text-sm py-2">
              <span className="text-[#8892B0]">Tenant ID</span>
              <span className="text-white font-mono text-xs bg-white/5 px-3 py-1 rounded-lg">demo-nexyaai</span>
            </div>
            <div className="flex justify-between items-center text-sm py-2">
              <span className="text-[#8892B0]">Última Sincronização</span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8892B0]" />
                <span className="text-white font-mono text-xs">Hoje, 12:09:20</span>
              </div>
            </div>
          </div>

          <div className="bg-accent/5 border border-accent/10 rounded-2xl p-6 flex gap-4">
            <ShieldCheck className="w-6 h-6 text-accent shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Criptografia Ativa</h4>
              <p className="text-[#8892B0] text-xs leading-relaxed italic">Suas mensagens e dados de clientes são processados em conformidade com as diretrizes de segurança da Energy Zapp.</p>
            </div>
          </div>

          <button className="w-full h-14 rounded-2xl bg-white/5 text-white font-bold text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-3">
            <RefreshCcw className="w-4 h-4" />
            Reiniciar Instância
          </button>
        </div>

        {/* QR Code / Info Card */}
        <div className="bg-[#030704] border border-white/5 rounded-[32px] p-8 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
          {/* Subtle noise and light effect */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-accent/5 blur-[80px] rounded-full" />
          
          <div className="relative">
            <div className="w-48 h-48 bg-white/5 rounded-[32px] border border-white/10 flex items-center justify-center relative group">
              <QrIcon className="w-32 h-32 text-white/20 group-hover:text-white/40 transition-all duration-700" />
              
              {/* Success Overlay since it's connected */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-accent/10 rounded-[32px] flex items-center justify-center backdrop-blur-sm border-2 border-accent/40"
              >
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-[0_0_30px_#00FFA3]">
                  <CheckCircle2 className="w-10 h-10 text-black" />
                </div>
              </motion.div>
            </div>
          </div>

          <div className="relative z-10 max-w-xs space-y-4">
            <h3 className="text-xl font-bold text-white">Dispositivo Conectado</h3>
            <p className="text-[#8892B0] text-sm leading-relaxed">
              O WhatsApp Energy Demo está operando normalmente. Para conectar um novo número, desconecte o atual primeiro.
            </p>
          </div>
          
          <div className="relative z-10 pt-4 w-full">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left flex items-center gap-4">
              <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-accent text-lg font-bold">W</div>
              <div>
                <p className="text-white text-sm font-bold">Energy Demo (Principal)</p>
                <p className="text-[#8892B0] text-xs">+55 11 99999-9999</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
