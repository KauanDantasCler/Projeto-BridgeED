

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Header } from "@/components/ui/header";
import {
    BookOpen,
    Compass,
    Briefcase,
    ArrowRight,
    TrendingDown,
    GraduationCap,
    Users,
    BarChart3,
    ChevronRight,
    Sparkles,
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" } }),
};

function SolutionCard({ icon: Icon, title, description, color, index }) {
    const colors = {
        green: "bg-accent text-accent-foreground",
        blue: "bg-primary/10 text-primary",
        amber: "bg-amber-50 text-amber-700",
    };
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={index}
            className="bg-white rounded-2xl p-8 shadow-sm border border-border border-primary/5 hover:shadow-lg hover:border-secondary/30 transition-all duration-300 group"
        >
            <div className={`w-14 h-14 rounded-xl ${colors[color]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-3">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </motion.div>
    );
}

function StatItem({ value, label }) {
    return (
        <div className="text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-secondary mb-1">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
        </div>
    );
}

export default function Dashboard() {

    return (
        <div className="overflow-hidden bg-[#F4F5F7]">
            <section className="relative py-20 sm:py-32 lg:py-40">
                <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-background" />
                <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <Header />

                    <div className="max-w-3xl ">
                        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
                            <span className="inline-flex text-secondary items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 text-sm font-bold mb-6">
                                <Sparkles className="w-4 h-4" />
                                Plataforma Educacional
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeUp} initial="hidden" animate="visible" custom={1}
                            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary leading-tight tracking-tight"
                        >
                            Constrói a ponte entre onde estás e o teu{" "}
                            <span className="text-secondary">futuro académico.</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp} initial="hidden" animate="visible" custom={2}
                            className="mt-6 text-md sm:text-lg text-black/70 text-muted-foreground leading-relaxed max-w-2xl"
                        >
                            A BridgeEd ajuda-te a superar o abismo entre o Ensino Secundário e a Faculdade
                            através de nivelamento à tua medida e orientação de carreira num só lugar.
                        </motion.p>

                        <motion.div
                            variants={fadeUp} initial="hidden" animate="visible" custom={3}
                            className="mt-10 flex flex-wrap gap-4"
                        >
                            <Link to="/register">
                                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white/90 font-bold px-8 h-[3rem] text-base rounded-xl shadow-lg shadow-secondary/20">
                                    Começar Agora — Gratuito
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </Link>
                            <Link to="/funcionalidades">
                                <Button size="lg" variant="outline" className="font-semibold px-8 text-secondary h-[3rem] border border-secondary/20 bg-white  text-base rounded-xl">
                                    Conhecer a Plataforma
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-12 bg-white border-y border-border border-primary/10 shadow-sm"> 
                <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
                    <StatItem value="10k+" label="Estudantes" />
                    <StatItem value="95%" label="Satisfação" />
                    <StatItem value="50+" label="Módulos" />
                    <StatItem value="30+" label="Parceiros" />
                </div>
            </section>

            <section className="py-20 sm:py-28 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-semibold mb-4 uppercase tracking-wider">
                                <TrendingDown className="w-3.5 h-3.5" /> O Problema
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight">
                                Sabias que cerca de{" "}
                                <span className="text-destructive">1 em cada 3 estudantes</span>{" "}
                                desiste ou muda de curso?
                            </h2>
                            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                                O sistema atual foca-se apenas em fazer-te entrar na faculdade, mas esquece-se de te
                                preparar para lá sobreviver. A falta de base em disciplinas exatas e a desorientação
                                profissional são as maiores causas de evasão.
                            </p>
                            <p className="mt-4 text-foreground font-semibold text-lg">
                                Nós mudamos essa realidade.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
                            className="relative"
                        >
                            <div className="bg-gradient-to-br from-destructive/5 to-primary/5 rounded-3xl p-10 space-y-6">
                                {[
                                    { icon: GraduationCap, label: "Falta de base em Cálculo e Física", pct: "67%" },
                                    { icon: Compass, label: "Desorientação profissional", pct: "54%" },
                                    { icon: Users, label: "Falta de apoio e mentoria", pct: "43%" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-card shadow-sm flex items-center justify-center shrink-0">
                                            <item.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1.5">
                                                <span className="text-sm font-medium text-foreground">{item.label}</span>
                                                <span className="text-sm font-bold text-destructive">{item.pct}</span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div className="h-full bg-destructive/60 rounded-full" style={{ width: item.pct }} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-20 sm:py-28 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold mb-4 uppercase tracking-wider">
                            A Solução
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
                            O que a BridgeEd faz por ti
                        </h2>
                        <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
                            Três ferramentas integradas para garantir que começas a faculdade com confiança.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <SolutionCard
                            icon={BookOpen}
                            title="Nivelamento Académico"
                            description="Módulos práticos de Matemática, Física e Introdução Universitária para começares as aulas sem medos."
                            color="green"
                            index={0}
                        />
                        <SolutionCard
                            icon={Compass}
                            title="Bússola de Carreira"
                            description="Um quiz vocacional inteligente alimentado com dados reais de salários e exigências do mercado atual."
                            color="blue"
                            index={1}
                        />
                        <SolutionCard
                            icon={Briefcase}
                            title="Central de Oportunidades"
                            description="Conexão direta com estágios, mentorias e eventos corporativos desde o teu primeiro dia."
                            color="amber"
                            index={2}
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 sm:py-28">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6">
                            Pronto para construir a tua ponte?
                        </h2>
                        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
                            Junta-te a milhares de estudantes que já estão a preparar o seu futuro académico com a BridgeEd.
                        </p>
                        <Link to="/register">
                            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold px-10 h-14 text-base rounded-xl shadow-lg shadow-secondary/20">
                                Criar Conta Gratuita
                                <ChevronRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}