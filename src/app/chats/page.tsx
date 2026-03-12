"use client";

import { useState } from "react";
import { 
  Search, 
  MoreVertical, 
  Paperclip, 
  Smile, 
  Mic, 
  Send,
  CheckCheck,
  Phone,
  Video,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const chats = [
  {
    id: 1,
    name: "João Silva",
    lastMessage: "Olá, gostaria de saber mais sobre o plano Energy.",
    time: "14:20",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Maria Oliveira",
    lastMessage: "Obrigada pelo atendimento!",
    time: "13:45",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    name: "Suporte Técnico",
    lastMessage: "Sua solicitação foi concluída.",
    time: "Ontem",
    unread: 0,
    online: true,
  },
  {
    id: 4,
    name: "Carlos Ferreira",
    lastMessage: "Pode me enviar o boleto?",
    time: "Ontem",
    unread: 5,
    online: false,
  },
];

const messages = [
  {
    id: 1,
    text: "Olá! Como posso ajudar você hoje?",
    time: "14:15",
    sender: "me",
    status: "read",
  },
  {
    id: 2,
    text: "Olá, gostaria de saber mais sobre o plano Energy.",
    time: "14:20",
    sender: "them",
  },
  {
    id: 3,
    text: "Claro! O plano Energy oferece automação completa com IA para suas vendas no WhatsApp.",
    time: "14:21",
    sender: "me",
    status: "sent",
  },
];

export default function ChatsPage() {
  const [activeChat, setActiveChat] = useState(chats[0]);
  const [message, setMessage] = useState("");

  return (
    <div className="flex h-[calc(100vh)] bg-background overflow-hidden font-sans">
      {/* Sidebar List */}
      <div className="w-[350px] border-r border-white/5 flex flex-col bg-sidebar/50">
        {/* Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/5 shrink-0">
          <h1 className="text-xl font-bold text-white">Mensagens</h1>
          <div className="flex gap-4 text-[#8892B0]">
            <MoreVertical className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>

        {/* Search */}
        <div className="p-4 shrink-0">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0] group-focus-within:text-accent transition-colors" />
            <input 
              type="text" 
              placeholder="Pesquisar conversas..."
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div 
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={cn(
                "flex items-center gap-4 px-6 py-4 cursor-pointer transition-all border-l-2",
                activeChat.id === chat.id 
                  ? "bg-accent/10 border-accent shadow-[inset_0_0_20px_rgba(0,255,163,0.05)]" 
                  : "border-transparent hover:bg-white/5"
              )}
            >
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center">
                  <User className="text-accent w-6 h-6" />
                </div>
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-[#030704] shadow-[0_0_10px_rgba(0,255,163,0.5)]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className={cn(
                    "font-semibold truncate text-sm",
                    activeChat.id === chat.id ? "text-accent" : "text-white"
                  )}>{chat.name}</h3>
                  <span className="text-[10px] text-[#8892B0]">{chat.time}</span>
                </div>
                <p className="text-xs text-[#8892B0] truncate line-clamp-1">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-accent/20">
                  <span className="text-[10px] font-bold text-black">{chat.unread}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Space */}
      <div className="flex-1 flex flex-col relative">
        {/* Chat Header */}
        <div className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-sidebar/30 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
              <User className="text-accent w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">{activeChat.name}</h2>
              <p className="text-[10px] text-accent font-medium">Online no WhatsApp</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-[#8892B0]">
            <Phone className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
            <Video className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
            <Search className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
            <MoreVertical className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(var(--accent) 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
          
          <div className="relative z-10 space-y-6">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={cn(
                  "flex w-full",
                  msg.sender === "me" ? "justify-end" : "justify-start"
                )}
              >
                <div className={cn(
                  "max-w-[70%] rounded-2xl px-5 py-3.5 shadow-xl relative group",
                  msg.sender === "me" 
                    ? "bg-accent text-black rounded-tr-none" 
                    : "bg-white/10 text-white backdrop-blur-sm border border-white/5 rounded-tl-none"
                )}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <div className={cn(
                    "flex items-center justify-end gap-1.5 mt-2",
                    msg.sender === "me" ? "text-black/60" : "text-white/40"
                  )}>
                    <span className="text-[10px] font-medium">{msg.time}</span>
                    {msg.sender === "me" && (
                      <CheckCheck className={cn(
                        "w-3.5 h-3.5",
                        msg.status === "read" ? "text-blue-600" : ""
                      )} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-sidebar/30 backdrop-blur-md border-t border-white/5">
          <div className="max-w-4xl mx-auto flex items-center gap-4">
            <div className="flex gap-2">
              <button className="p-2.5 rounded-full hover:bg-white/5 text-[#8892B0] hover:text-accent transition-all">
                <Smile className="w-6 h-6" />
              </button>
              <button className="p-2.5 rounded-full hover:bg-white/5 text-[#8892B0] hover:text-accent transition-all">
                <Paperclip className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-6 text-sm text-white focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all shadow-inner"
              />
            </div>

            <button className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-lg",
              message.trim() 
                ? "bg-accent text-black scale-100 shadow-accent/20 hover:scale-105 active:scale-95" 
                : "bg-white/5 text-[#8892B0] scale-95"
            )}>
              {message.trim() ? <Send className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
