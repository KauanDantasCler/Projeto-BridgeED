import { Button } from "@/components/ui/button"; // Mantenha se estiver usando Shadcn
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Brain, Compass, FileText, Flame, Layers, Rocket, TrendingUp } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

// Importando os componentes que criamos acima
import KpiCard from "../components/ui/Painel/KpiCard";
import ProgressRing from "../components/ui/Painel/ProgressRing";
import TrailCard from "../components/ui/Painel/TrailCard";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
    }),
};

const trails = [
    { icon: BookOpen, title: "Cálculo I", topics: "Limites · Derivadas · Integrais", status: "Próxima", href: "/painel/calculo" },
    { icon: Layers, title: "Álgebra Linear", topics: "Matrizes · Vetores · Espaços Vetoriais", status: "Próxima", href: "/painel/algebra" },
    { icon: Brain, title: "Simulados ENEM", topics: "Matemática · Ciências · Linguagens", status: "ENEM", href: "/painel/simulados" },
    { icon: Compass, title: "Bússola de Carreira", topics: "Vocacional · Webinars · Mercado", status: "Novo", href: "/painel/bussola" },
];

export default function Painel() {
    return (

        
        <div className="space-y-8 max-w-6xl mx-auto w-full">
            {/* 1. HERO BANNER (Verde Suave) */}
            <motion.div
                variants={fadeUp} initial="hidden" animate="visible" custom={0}
                className="bg-[#EEF8F3] rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-10"
            >
                <div className="flex-1 text-center lg:text-left">
                    {/* Tag Pequena */}
                    <div className="inline-flex items-center justify-center lg:justify-start gap-2 px-3 py-1.5 rounded-full bg-[#D1EFE4] text-[#208765] text-xs font-bold mb-5">
                        <Rocket className="w-3.5 h-3.5" />
                        Bem-vindo à BridgeEd!
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1A1D29] mb-4 tracking-tight">
                        Do ENEM ao Sucesso Acadêmico
                    </h2>

                    <p className="text-gray-500 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 text-sm lg:text-base">
                        A tua jornada começa agora. Escolhe a tua primeira trilha e dá o primeiro passo rumo ao sucesso universitário.
                    </p>

                    <Link to="/painel/trilha">
                        {/* Se não usar Shadcn, troque <Button> por <button> */}
                        <Button className="bg-[#2EB086] hover:bg-[#269470] text-white font-bold text-sm px-6 py-6 rounded-xl shadow-md transition-all w-full sm:w-auto">
                            Iniciar Minha Trilha
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </Link>
                </div>

                {/* Progresso Circular à direita */}
                <div className="flex flex-col items-center gap-3 shrink-0 bg-white/40 p-6 rounded-3xl">
                    <ProgressRing percentage={0} />
                    <p className="text-xs text-gray-500 font-medium">Progresso geral</p>
                </div>
            </motion.div>

            {/* 2. KPIs ZERADOS (Responsivo: 1 coluna no mobile, 3 no PC) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}>
                    <KpiCard icon={FileText} title="Simulados Feitos" value="0" subtitle="Nenhum simulado ainda" />
                </motion.div>
                <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}>
                    <KpiCard icon={TrendingUp} title="Taxa de Aprovação" value="—" subtitle="Complete simulados para ver" />
                </motion.div>
                <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
                    <KpiCard icon={Flame} title="Sequência de Dias" value="0" subtitle="Estuda hoje para começar!" />
                </motion.div>
            </div>

            {/* 3. TRILHAS DISPONÍVEIS */}
            <div>
                <div className="mb-6">
                    <h3 className="text-xl font-extrabold text-[#1A1D29]">Trilhas Disponíveis</h3>
                    <p className="text-sm text-gray-500 mt-1">Escolhe por onde começar a tua jornada</p>
                </div>

                {/* Grid de 2 colunas no PC, 1 no Mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {trails.map((trail, i) => (
                        <motion.div key={i} variants={fadeUp} initial="hidden" animate="visible" custom={i + 4}>
                            <Link to={trail.href} className="block outline-none">
                                <TrailCard {...trail} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>

        </div>
    );
}