"use client";

import { useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Calendar as CalendarIcon,
  Clock,
  User,
  MoreHorizontal,
  Search,
  Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const months = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const appointments = [
  {
    id: 1,
    client: "João Silva",
    service: "Consultoria Energética",
    time: "09:00 - 10:00",
    date: 15,
    status: "confirmed",
  },
  {
    id: 2,
    client: "Maria Oliveira",
    service: "Instalação Painéis",
    time: "14:30 - 16:00",
    date: 15,
    status: "pending",
  },
  {
    id: 3,
    client: "Carlos Ferreira",
    service: "Manutenção Preventiva",
    time: "11:00 - 12:00",
    date: 16,
    status: "confirmed",
  },
];

export default function SchedulingPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Agendamentos</h1>
          <p className="text-[#8892B0] mt-1">Gerencie e acompanhe todos os compromissos marcados pela IA.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
            <input 
              type="text" 
              placeholder="Buscar agendamento..."
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent/40 transition-all w-64"
            />
          </div>
          <button className="flex items-center gap-2 bg-accent text-black px-5 py-2.5 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-accent/20">
            <Plus className="w-4 h-4" />
            Novo Agendamento
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Calendar Card */}
        <div className="xl:col-span-2 bg-card border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20">
                <CalendarIcon className="text-accent w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{months[currentDate.getMonth()]}</h2>
                <p className="text-sm text-[#8892B0]">{currentDate.getFullYear()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={prevMonth}
                className="p-2.5 rounded-xl hover:bg-white/5 text-[#8892B0] hover:text-white transition-all border border-transparent hover:border-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="px-4 py-2 text-xs font-bold text-accent bg-accent/10 rounded-lg border border-accent/20">
                Hoje
              </button>
              <button 
                onClick={nextMonth}
                className="p-2.5 rounded-xl hover:bg-white/5 text-[#8892B0] hover:text-white transition-all border border-transparent hover:border-white/10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-7 mb-4">
              {days.map(day => (
                <div key={day} className="text-center text-xs font-bold text-[#8892B0] uppercase tracking-widest pb-4">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {/* Empty days from prev month */}
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square p-2 opacity-20">
                  <div className="w-full h-full rounded-2xl border border-dashed border-white/10" />
                </div>
              ))}
              
              {/* Current month days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const hasAppointments = appointments.some(a => a.date === day);
                const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();

                return (
                  <div key={day} className="aspect-square p-1 group cursor-pointer">
                    <div className={cn(
                      "w-full h-full rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center relative overflow-hidden",
                      isToday 
                        ? "bg-accent border-accent shadow-lg shadow-accent/20" 
                        : "bg-white/[0.02] border-white/5 hover:border-accent/40 hover:bg-white/[0.04]",
                      hasAppointments && !isToday && "border-accent/30"
                    )}>
                      <span className={cn(
                        "text-sm font-bold",
                        isToday ? "text-black" : "text-white group-hover:text-accent"
                      )}>{day}</span>
                      
                      {hasAppointments && (
                        <div className={cn(
                          "absolute bottom-2 w-1.5 h-1.5 rounded-full",
                          isToday ? "bg-black" : "bg-accent"
                        )} />
                      )}

                      {/* Hover effect background */}
                      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar - Upcoming Appointments */}
        <div className="space-y-6">
          <div className="bg-card border border-white/5 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg text-white">Próximos Compromissos</h3>
              <Filter className="w-4 h-4 text-[#8892B0] cursor-pointer hover:text-white" />
            </div>

            <div className="space-y-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="group p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-accent/30 hover:bg-white/[0.05] transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                        <User className="text-accent w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-accent transition-colors">{apt.client}</h4>
                        <p className="text-[10px] text-[#8892B0]">{apt.service}</p>
                      </div>
                    </div>
                    <button className="text-[#8892B0] hover:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-3 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-accent" />
                      <span className="text-[10px] text-white font-medium">{apt.time}</span>
                    </div>
                    <div className={cn(
                      "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider",
                      apt.status === "confirmed" ? "bg-accent/10 text-accent" : "bg-yellow-500/10 text-yellow-500"
                    )}>
                      {apt.status === "confirmed" ? "Confirmado" : "Pendente"}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-8 py-3 rounded-xl border border-white/10 text-sm font-bold text-[#8892B0] hover:text-white hover:bg-white/5 transition-all">
              Ver Todos os Compromissos
            </button>
          </div>

          {/* Stats / Quick Info */}
          <div className="bg-gradient-to-br from-accent/20 to-transparent border border-accent/20 rounded-3xl p-8 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-accent font-bold text-sm uppercase tracking-widest mb-2">Visão Geral</h4>
              <p className="text-white text-2xl font-bold">12 Agendamentos</p>
              <p className="text-[#8892B0] text-xs mt-1">Para esta semana</p>
            </div>
            <CalendarIcon className="absolute -right-4 -bottom-4 w-24 h-24 text-accent/10 group-hover:scale-110 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
