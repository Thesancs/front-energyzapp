"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  MessageCircle,
  Bot,
  Smartphone,
  Settings,
  LogOut,
  Zap,
  Calendar
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  { name: "Painel", href: "/", icon: BarChart3 },
  { name: "WhatsApp", href: "/whatsapp", icon: Smartphone },
  { name: "Chats", href: "/chats", icon: MessageCircle },
  { name: "Agente IA", href: "/agent", icon: Bot },
  { name: "Agendamentos", href: "/scheduling", icon: Calendar },
  { name: "Configurações", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={false}
      animate={{ width: isHovered ? 256 : 80 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex h-full flex-col bg-sidebar border-r border-white/5 overflow-hidden z-50 shadow-2xl shrink-0"
    >
      {/* Logo Area */}
      <div className="flex h-20 items-center px-4 border-b border-white/5 shrink-0 overflow-hidden">
        <Link href="/" className="flex items-center w-full">
          <AnimatePresence mode="wait">
            {isHovered ? (
              <motion.div
                key="full-logo"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="px-2"
              >
                <Image
                  src="/Energyzapp.svg"
                  alt="Energy Zapp Logo"
                  width={180}
                  height={40}
                  className="h-64 w-auto object-contain"
                />
              </motion.div>
            ) : (
              <motion.div
                key="icon-logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="w-full flex justify-center"
              >
                <Image
                  src="/Logomarca EnergyZapp.svg"
                  alt="Energy Zapp Icon"
                  width={40}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1 px-3 py-8 overflow-y-auto overflow-x-hidden">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-xl transition-all duration-300",
                isActive
                  ? "bg-accent text-black"
                  : "text-[#8892B0] hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn(
                "w-6 h-6 shrink-0",
                isActive ? "text-black" : "text-[#8892B0] group-hover:text-white"
              )} />
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Footer / User */}
      <div className="p-3 border-t border-white/5 bg-[#030704] shrink-0">
        <div className={cn(
          "p-3 rounded-xl bg-white/[0.03] space-y-3 transition-all duration-300",
          !isHovered && "bg-transparent p-0"
        )}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
              <span className="text-accent font-bold text-xs">EN</span>
            </div>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 overflow-hidden"
              >
                <p className="text-sm font-bold text-white truncate">Energy Demo</p>
                <p className="text-[10px] text-[#8892B0] truncate">Teste@email.com</p>
              </motion.div>
            )}
          </div>
          {isHovered && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-white/5 text-[#8892B0] text-xs hover:text-red-400 hover:bg-red-400/10 transition-all border border-transparent hover:border-red-400/20"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </motion.button>
          )}
          {!isHovered && (
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 text-[#8892B0] hover:text-red-400 hover:bg-red-400/10 transition-all">
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
