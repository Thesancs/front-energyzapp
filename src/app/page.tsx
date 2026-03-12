"use client";

import {
  TrendingUp,
  Users,
  Target,
  Calendar,
  ChevronRight,
  ArrowUpRight,
  PieChart as PieChartIcon,
  Zap,
  Clock,
  MessageSquare,
  Search,
  ArrowDownRight,
  Filter,
  Download,
  MoreVertical,
  AlertTriangle,
  UserCheck,
  DollarSign,
  Repeat,
  Headphones,
  FileText,
  Volume2,
  Video,
  Flame,
  MousePointer2
} from "lucide-react";
import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const mainKPIs = [
  { title: "Conversas Hoje", value: "128", sub: "+12% vs ontem", icon: MessageSquare, color: "text-blue-400" },
  { title: "Conversas no Mês", value: "2.931", sub: "+8% vs fev", icon: Repeat, color: "text-purple-400" },
  { title: "Leads Qualificados", value: "1.520", sub: "52% de conversão", icon: UserCheck, color: "text-accent" },
  { title: "Vendas", value: "148", sub: "Ticket médio R$ 556", icon: Target, color: "text-accent" },
  { title: "Receita", value: "R$ 82.300", sub: "Meta: R$ 100k", icon: DollarSign, color: "text-accent", highlight: true },
];

const alerts = [
  { type: "warning", text: "14 leads aguardando resposta humana", icon: AlertTriangle },
  { type: "warning", text: "5 reuniões não confirmadas", icon: Calendar },
  { type: "warning", text: "9 oportunidades quentes sem follow-up", icon: Flame },
];

const objections = [
  { label: "Preço alto", value: 41 },
  { label: "Preciso pensar", value: 27 },
  { label: "Comparando concorrentes", value: 18 },
  { label: "Sem orçamento", value: 14 },
];

const coolingLeads = [
  { name: "João", status: "Última resposta: 18h atrás", urgency: "high" },
  { name: "Carla", status: "Proposta enviada há 2 dias", urgency: "medium" },
  { name: "Pedro", status: "Pediu preço e não respondeu", urgency: "high" },
];

const chartData = [
  45, 52, 48, 70, 65, 58, 85, 95, 80, 110,
  130, 115, 105, 128, 140, 125, 115, 145, 160, 150,
  175, 190, 185, 210, 230, 215, 195, 225, 250, 240
];

export default function Dashboard() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 font-sans">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Painel <span className="text-[#8892B0] font-light">Comercial</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-2xl text-[11px] font-bold text-red-400">
            <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
            14 LEADS CRÍTICOS
          </div>
          <button className="flex items-center gap-2 bg-white/5 text-white px-6 py-2.5 rounded-2xl font-bold text-sm border border-white/10 hover:bg-white/10 transition-all">
            <Download className="w-4 h-4" /> Relatórios
          </button>
        </div>
      </header>

      {/* Seção 1 — KPIs Principais */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {mainKPIs.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "p-8 rounded-[32px] border transition-all duration-500 bg-card",
              kpi.highlight ? "border-accent/30 bg-accent/[0.02]" : "border-white/5"
            )}
          >
            <div className="flex items-center justify-between mb-6">
              <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10", kpi.highlight && "border-accent/20 bg-accent/10")}>
                <kpi.icon className={cn("w-5 h-5", kpi.color)} />
              </div>
            </div>
            <p className="text-[#8892B0] text-xs font-bold uppercase tracking-widest mb-1">{kpi.title}</p>
            <h3 className="text-3xl font-bold text-white mb-2">{kpi.value}</h3>
            <p className="text-[10px] font-medium text-[#8892B0]">{kpi.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Seção 3 — Gráfico de Conversas */}
        <div className="xl:col-span-8 bg-card border border-white/5 rounded-[40px] p-8 lg:p-10">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold text-white">Conversas por dia</h3>
              <p className="text-sm text-[#8892B0]">Tendência de entrada nos últimos 30 dias</p>
            </div>
            <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none">
              <option>Últimos 30 dias</option>
              <option>Últimos 7 dias</option>
            </select>
          </div>

          <div
            className="h-[300px] w-full relative group cursor-crosshair"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const step = rect.width / (chartData.length - 1);
              const index = Math.round(x / step);
              if (index >= 0 && index < chartData.length) {
                setHoveredIndex(index);
                setMousePos({ x, y: e.clientY - rect.top });
              }
            }}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Simple Line Chart Simulation with SVG */}
            <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FFA3" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#00FFA3" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Data Path */}
              <path
                d={`M ${chartData.map((val, i) => `${(i / (chartData.length - 1)) * 1000},${300 - (val / Math.max(...chartData)) * 250}`).join(' L ')} L 1000,300 L 0,300 Z`}
                fill="url(#lineFill)"
              />
              <path
                d={`M ${chartData.map((val, i) => `${(i / (chartData.length - 1)) * 1000},${300 - (val / Math.max(...chartData)) * 250}`).join(' L ')}`}
                fill="none"
                stroke="#00FFA3"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              {/* Indicator Line */}
              {hoveredIndex !== null && (
                <line
                  x1={(hoveredIndex / (chartData.length - 1)) * 1000}
                  y1="0"
                  x2={(hoveredIndex / (chartData.length - 1)) * 1000}
                  y2="300"
                  stroke="#00FFA3"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
              )}
            </svg>

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredIndex !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute z-30 pointer-events-none"
                  style={{
                    left: `${(hoveredIndex / (chartData.length - 1)) * 100}%`,
                    top: `${300 - (chartData[hoveredIndex] / Math.max(...chartData)) * 250}px`,
                    transform: 'translate(-50%, -120%)'
                  }}
                >
                  <div className="bg-[#030712] border border-accent/20 px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(0,255,163,0.1)] backdrop-blur-md">
                    <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-0.5">Dia {hoveredIndex + 1}</p>
                    <p className="text-xl font-black text-white">{chartData[hoveredIndex]} <span className="text-[10px] font-medium text-[#8892B0]">conversas</span></p>
                  </div>
                  {/* Tooltip Arrow */}
                  <div className="w-2 h-2 bg-[#030712] border-r border-b border-accent/20 rotate-45 mx-auto -mt-1" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scale background */}
            <div className="absolute inset-0 flex justify-between items-end pointer-events-none pb-2 text-[10px] text-white/10">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-full border-l border-white/5 flex items-end ml-4">Dia {i * 5 + 1}</div>)}
            </div>
          </div>
        </div>

        {/* Alertas Inteligentes em lugar do Pipeline */}
        <div className="xl:col-span-4 bg-red-500/[0.03] border border-red-500/10 rounded-[40px] p-8 lg:p-10 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-red-400 mb-8 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6" />
            Atenção Mediata
          </h3>
          <div className="space-y-4">
            {alerts.map((alert, i) => (
              <div key={i} className="flex items-center gap-4 p-5 rounded-3xl bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 transition-all cursor-pointer group">
                <alert.icon className="w-6 h-6 text-red-400" />
                <span className="text-sm font-medium text-red-200/80 group-hover:text-white transition-colors">{alert.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {/* Seção 4 — Performance da IA */}
        <div className="bg-card border border-white/5 rounded-[40px] p-8 lg:p-10">
          <h3 className="text-xl font-bold text-white mb-8 border-b border-white/5 pb-4">Performance da IA</h3>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-widest">Tempo médio resp.</p>
              <h4 className="text-2xl font-bold text-accent">2.7s</h4>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[90%] h-full bg-accent" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-widest">Taxa de resposta</p>
              <h4 className="text-2xl font-bold text-white">96%</h4>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[96%] h-full bg-blue-400" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-widest">IA Conduziu</p>
              <h4 className="text-2xl font-bold text-white">92%</h4>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-widest">Interv. Humana</p>
              <h4 className="text-2xl font-bold text-orange-400">8%</h4>
            </div>
          </div>
        </div>

        {/* Seção 5 — Atividade da IA */}
        <div className="bg-card border border-white/5 rounded-[40px] p-8 lg:p-10">
          <h3 className="text-xl font-bold text-white mb-8 border-b border-white/5 pb-4">Atividade da IA</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-white/80">Mensagens enviadas</span>
              </div>
              <span className="text-sm font-black text-white">4.231</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-white/80">Áudios enviados</span>
              </div>
              <span className="text-sm font-black text-white">321</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Video className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium text-white/80">Vídeos enviados</span>
              </div>
              <span className="text-sm font-black text-white">97</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-white/80">Follow-ups enviados</span>
              </div>
              <span className="text-sm font-black text-white">612</span>
            </div>
          </div>
        </div>

        {/* Pipeline Comercial em lugar dos Alertas */}
        <div className="bg-card border border-white/5 rounded-[40px] p-8 lg:p-10">
          <h3 className="text-xl font-bold text-white mb-8">Pipeline Comercial</h3>
          <div className="space-y-2">
            {[
              { label: "Conversas iniciadas", value: "2.931", perc: 100 },
              { label: "Qualificados", value: "1.520", perc: 52 },
              { label: "Propostas enviadas", value: "620", perc: 41 },
              { label: "Negociação", value: "310", perc: 50 },
              { label: "Vendas", value: "148", perc: 48 },
            ].map((step, i) => (
              <div key={i} className="relative py-3 px-6 bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden group">
                <div
                  className="absolute left-0 top-0 bottom-0 bg-accent/10 border-r border-accent/20 transition-all"
                  style={{ width: `${step.perc}%` }}
                />
                <div className="relative flex justify-between items-center z-10">
                  <span className="text-xs font-bold text-white/70 group-hover:text-white transition-colors capitalize">{step.label}</span>
                  <div className="text-right">
                    <span className="text-sm font-black text-white">{step.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {/* Seção 6 + 11 — Follow-up & Previsão */}
        <div className="xl:col-span-2 bg-card border border-white/5 rounded-[40px] p-8 lg:p-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Follow-up Automático</h3>
            <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold rounded-lg border border-accent/20">ATIVO</span>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/[0.02] p-6 rounded-3xl border border-white/5">
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-widest mb-2">Leads em Follow-up</p>
              <h4 className="text-3xl font-bold text-white">418</h4>
            </div>
            <div className="bg-white/[0.02] p-6 rounded-3xl border border-white/5">
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-widest mb-2">Enviados Hoje</p>
              <h4 className="text-3xl font-bold text-accent">92</h4>
            </div>
            <div className="col-span-2 p-6 rounded-3xl bg-accent text-black">
              <div className="flex justify-between items-center mb-1">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Previsão de Receita</p>
                <TrendingUp className="w-4 h-4 opacity-60" />
              </div>
              <h4 className="text-2xl font-black">R$ 40.040</h4>
              <p className="text-[10px] font-bold opacity-60 mt-1">28% Prob. sobre R$ 143k ativos</p>
            </div>
          </div>
        </div>

        {/* Seção 7 — Leads Prestes a Esfriar */}
        <div className="bg-card border border-white/5 rounded-[40px] p-8 lg:p-10">
          <h3 className="text-xl font-bold text-white mb-8">Leads em Risco</h3>
          <div className="space-y-4">
            {coolingLeads.map((lead, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between hover:bg-white/5 transition-all group cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-accent transition-colors">{lead.name}</p>
                  <p className="text-[10px] text-[#8892B0]">{lead.status}</p>
                </div>
                <button className="p-2 rounded-lg bg-orange-500/10 text-orange-400 opacity-0 group-hover:opacity-100 transition-all">
                  <Zap className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Seção 9 — Inteligência de Objeções */}
        <div className="bg-card border border-white/10 rounded-[40px] p-8 lg:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full" />
          <h3 className="text-xl font-bold text-white mb-8">Inteligência de Objeções</h3>
          <div className="space-y-6">
            {objections.map((obj, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-[#8892B0]">{obj.label}</span>
                  <span className="text-white">{obj.value}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${obj.value}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-accent/40"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-white/5">
        {/* Seção 15 — Função Atual da IA */}
        <div className="flex flex-col md:flex-row gap-8 items-center bg-white/[0.01] p-8 rounded-[40px] border border-white/5">
          <div className="w-48 h-48 shrink-0 relative flex items-center justify-center">
            {/* Donut Chart Mockup */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="96" cy="96" r="80" stroke="#ffffff10" strokeWidth="20" fill="transparent" />
              <circle cx="96" cy="96" r="80" stroke="#00FFA3" strokeWidth="20" fill="transparent" strokeDasharray="502" strokeDashoffset="261" strokeLinecap="round" />
              <circle cx="96" cy="96" r="80" stroke="#3b82f6" strokeWidth="20" fill="transparent" strokeDasharray="502" strokeDashoffset="400" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Zap className="w-8 h-8 text-accent mb-1" />
              <p className="text-[10px] font-black text-white/40 uppercase">AI MODE</p>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <h4 className="text-xl font-bold text-white">Modo Ativo da IA</h4>
            <p className="text-[#8892B0] text-sm italic">Como o sistema está sendo utilizado neste período.</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xl font-black text-accent">48%</p>
                <p className="text-[10px] font-bold text-[#8892B0] uppercase">Qualificação</p>
              </div>
              <div>
                <p className="text-xl font-black text-blue-400">31%</p>
                <p className="text-[10px] font-bold text-[#8892B0] uppercase">Agendamento</p>
              </div>
              <div>
                <p className="text-xl font-black text-white">21%</p>
                <p className="text-[10px] font-bold text-[#8892B0] uppercase">Fechamento</p>
              </div>
            </div>
          </div>
        </div>

        {/* Seção 13 + 8 — Engajamento & Recuperação */}
        <div className="grid grid-cols-2 gap-6 bg-accent/5 p-8 rounded-[40px] border border-accent/10">
          <div className="space-y-6">
            <h4 className="text-white font-bold flex items-center gap-2">
              <MousePointer2 className="w-5 h-5 text-accent" />
              Engajamento
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center"><span className="text-xs text-[#8892B0]">Taxa resp.</span><span className="text-sm font-bold text-white">82%</span></div>
              <div className="flex justify-between items-center"><span className="text-xs text-[#8892B0]">Tempo médio</span><span className="text-sm font-bold text-white">7m 41s</span></div>
              <div className="flex justify-between items-center"><span className="text-xs text-[#8892B0]">Msg p/ conv.</span><span className="text-sm font-bold text-white">5.3</span></div>
            </div>
          </div>
          <div className="space-y-6 border-l border-white/5 pl-6">
            <h4 className="text-white font-bold flex items-center gap-2">
              <Repeat className="w-5 h-5 text-accent" />
              Recuperação
            </h4>
            <div className="space-y-1">
              <p className="text-3xl font-black text-accent">27</p>
              <p className="text-[10px] font-bold text-[#8892B0] uppercase tracking-tighter">Leads recuperados</p>
            </div>
            <div className="pt-2">
              <p className="text-sm font-bold text-white">R$ 18.420</p>
              <p className="text-[10px] text-[#8892B0]">Valor real salvo pela IA</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
