import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    GraduationCap,
    Home,
    Network,
    FileText,
    Compass,
    BookOpen,
    Layers,
    Video,
    ShieldAlert,
    ChevronLeft,
    ChevronRight
    } from "lucide-react";

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const location = useLocation(); // Para saber qual link está ativo

    // Listas de navegação para facilitar a manutenção
    const menuPrincipal = [
        { name: "Início", icon: Home, path: "/painel" },
        { name: "Minha Trilha", icon: Network, path: "/painel/trilha" },
        { name: "Simulados", icon: FileText, path: "/painel/simulados" },
        { name: "Bússola de Carreira", icon: Compass, path: "/painel/bussola" },
    ];

    const menuConteudo = [
        { name: "Cálculo I", icon: BookOpen, path: "/painel/calculo" },
        { name: "Álgebra Linear", icon: Layers, path: "/painel/algebra" },
        { name: "Webinars", icon: Video, path: "/painel/webinars" },
    ];

    // Função auxiliar para verificar se o link está ativo
    const isActive = (path) => location.pathname === path;

    return (
        <aside
        className={`relative hidden md:flex flex-col h-screen bg-[#0C162D] transition-all duration-300 ease-in-out border-r border-[#1A2642] ${
            isCollapsed ? "w-20" : "w-64"
        }`}
        >
        {/* 1. CABEÇALHO / LOGO */}
        <div className="flex items-center gap-3 p-5 h-20 shrink-0">
            <div className="bg-[#2EB086] text-white p-2 rounded-xl flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" strokeWidth={2} />
            </div>
            {!isCollapsed && (
            <div className="flex flex-col whitespace-nowrap overflow-hidden">
                <span className="text-white font-bold text-lg leading-tight tracking-wide">
                BridgeEd
                </span>
                <span className="text-[#647C9F] text-[10px] uppercase font-semibold tracking-wider">
                Plataforma Educacional
                </span>
            </div>
            )}
        </div>

        {/* 2. ÁREA DE SCROLL DOS MENUS */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-[#1A2642] scrollbar-track-transparent">
            
            {/* SEÇÃO: PRINCIPAL */}
            <div className="px-3 py-4">
            {!isCollapsed && (
                <h3 className="text-[#4A5D7A] text-[11px] font-bold uppercase tracking-wider mb-2 px-3">
                Principal
                </h3>
            )}
            <ul className="space-y-1">
                {menuPrincipal.map((item) => (
                <li key={item.name}>
                    <Link
                    to={item.path}
                    title={isCollapsed ? item.name : ""}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                        isActive(item.path)
                        ? "bg-[#1A2642] text-white"
                        : "text-[#8A9BB4] hover:bg-[#1A2642]/50 hover:text-white"
                    }`}
                    >
                    {/* Indicador Verde lateral quando ativo */}
                    {isActive(item.path) && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/5 bg-[#2EB086] rounded-r-md"></div>
                    )}
                    <item.icon className={`w-5 h-5 shrink-0 ${isActive(item.path) ? "text-[#2EB086]" : "text-[#647C9F] group-hover:text-white"}`} />
                    {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
                    </Link>
                </li>
                ))}
            </ul>
            </div>

            {/* SEÇÃO: CONTEÚDO */}
            <div className="px-3 py-2">
            {!isCollapsed && (
                <h3 className="text-[#4A5D7A] text-[11px] font-bold uppercase tracking-wider mb-2 px-3">
                Conteúdo
                </h3>
            )}
            <ul className="space-y-1">
                {menuConteudo.map((item) => (
                <li key={item.name}>
                    <Link
                    to={item.path}
                    title={isCollapsed ? item.name : ""}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                        isActive(item.path)
                        ? "bg-[#1A2642] text-white"
                        : "text-[#8A9BB4] hover:bg-[#1A2642]/50 hover:text-white"
                    }`}
                    >
                    {isActive(item.path) && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/5 bg-[#2EB086] rounded-r-md"></div>
                    )}
                    <item.icon className={`w-5 h-5 shrink-0 ${isActive(item.path) ? "text-[#2EB086]" : "text-[#647C9F] group-hover:text-white"}`} />
                    {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
                    </Link>
                </li>
                ))}
            </ul>
            </div>
        </div>

        {/* 3. RODAPÉ DO MENU (Admin & Recolher) */}
        <div className="p-3 border-t border-[#1A2642] space-y-1 shrink-0">
            <button
            title={isCollapsed ? "Painel Admin" : ""}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-[#E55C5C] hover:bg-[#E55C5C]/10 transition-colors group"
            >
            <ShieldAlert className="w-5 h-5 shrink-0 text-[#E55C5C]" />
            {!isCollapsed && <span className="whitespace-nowrap">Painel Admin</span>}
            </button>

            <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? "Expandir" : "Recolher"}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-[#647C9F] hover:bg-[#1A2642] hover:text-white transition-colors"
            >
            {isCollapsed ? (
                <ChevronRight className="w-5 h-5 shrink-0 mx-auto" />
            ) : (
                <>
                <ChevronLeft className="w-5 h-5 shrink-0" />
                <span className="whitespace-nowrap">Recolher</span>
                </>
            )}
            </button>
        </div>
        </aside>
    );
    }