import React from "react"
import { GraduationCap, Menu } from "lucide-react"
import { Button } from "@/components/ui/button" 
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet" 
import { Link } from "react-router-dom"


export function Header() {
    const navLinks = [
        { label: "Início", href: "/dashboard", active: true },
        { label: "Sobre Nós", href: "/sobre-nos" },
        { label: "Funcionalidades", href: "/funcionalidades" },
        { label: "Planos", href: "/planos" },
    ];

    return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">
                    

                    <a href="#" className="flex items-center gap-3 shrink-0">
                    <div className="bg-primary text-white p-2 rounded-xl flex items-center justify-center shadow-sm">
                        <GraduationCap className="w-6 h-6" strokeWidth={2} />
                    </div>
                    <span className="text-primary font-bold text-xl tracking-tight">
                        BridgeEd
                    </span>
                    </a>

                    <nav className="hidden md:flex items-center gap-6 lg:gap-8 bg-[#F9FAFB]/50 px-6 py-2 rounded-full border border-gray-100/50">
                    {navLinks.map((link) => (
                        <a
                        key={link.label}
                        href={link.href}
                        className={`font-medium text-sm transition-colors ${
                            link.active 
                            ? "text-primary hover:opacity-80" 
                            : "text-[#6B7280] hover:text-primary"
                        }`}
                        >
                        {link.label}
                        </a>
                    ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-4 lg:gap-6 shrink-0">
                    <Link 
                        to="/login" 
                        className="text-[#1A1D29] font-semibold text-sm transition-colors hover:opacity-80"
                        >
                        Entrar
                    </Link>
                    
                    <Link to="/register">
                        <Button
                            className="bg-secondary hover:bg-secondary/90 text-white font-bold text-sm px-6 py-5 rounded-xl transition-all duration-200 shadow-sm">
                            Começar Agora
                        </Button>
                    </Link>
                    
                    </div>

                    <div className="flex md:hidden items-center shrink-0">
                    <Sheet>
                        <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-primary">
                            <Menu className="w-6 h-6" />
                        </Button>
                        </SheetTrigger>
                        
                        <SheetContent side="right" className="w-[280px] sm:w-[350px] bg-white pt-12 border-l border-gray-100 items-center">
                        <nav className="flex flex-col gap-6 border-t border-gray-100 pt-6">
                            {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className={`font-semibold text-base py-2 border-b border-gray-100 items-center ${
                                link.active ? "text-primary" : "text-[#6B7280]"
                                }`}
                            >
                                {link.label}
                            </a>
                            ))}
                            
                            <div className="flex flex-col gap-4 pt-6 items-center border-t-2 border-none">
                                <Link 
                                    to="/login" 
                                    className="text-secondary  font-semibold text-sm transition-colors hover:opacity-80"
                                    >
                                    Entrar
                                </Link>
                                <Link to="/register">
                                    <Button
                                        className="bg-secondary hover:bg-secondary/90 text-white font-bold text-sm px-6 py-5 rounded-xl transition-all duration-200 shadow-sm">
                                        Começar Agora
                                    </Button>
                                </Link>
                            </div>
                        </nav>
                        </SheetContent>
                    </Sheet>
                    </div>

                </div>
                </header>
  )
}