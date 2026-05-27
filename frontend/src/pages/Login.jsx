import logo from "@/assets/logo.svg";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import api from '@/services/api'

const login = () => {
    const [showPass, setShowPass] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [Error, setErrorState] = useState("");

    const { login } = useAuth();

    const sendLoginRequest = async (e) => {
        e.preventDefault()
        setErrorState("")
        try {
            const response = await api.post('/auth/login', { email, password })
            const token = response.data.token
            login(token)
            navigate('/painel')
        } catch (error) {
            setErrorState("Email ou senha incorretos.")
        }
    }
    

    const navigate = useNavigate();
    

    return (
        <>
            <div className="flex flex-col md:flex-row w-full min-h-screen md:w-[98vw] md:h-[95vh] md:absolute md:top-1/2 md:left-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 rounded-lg overflow-hidden">
                <Card className="hidden md:flex bg-gradient-to-b from-[#173B73] to-[#102B59] border-none rounded-none w-1/2 flex-col !ring-0 p-0">
                    <div className="ml-6 h-1/2 text-4xl font-bold text-white mb-4  pb-2">

                        <div className="h-1/3 text-4xl text-white  flex items-center gap-2">
                            <img src={logo} alt="Logo" className="w-6 h-6 text-secondary-foreground" />
                            <h1 className="text-white font-extrabold text-xl tracking-tight font-sans">BridgeEd</h1>
                        </div>

                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                            <h2 className="mt-4 text-3xl font-extrabold text-white leading-tight mb-4 font-sans">
                                A tua ponte para o<br />
                                <span className="text-secondary text-[#34B486] font-sans">sucesso académico</span>
                            </h2>
                            <p className=" text-white/60 text-sm leading-relaxed max-w-sm">
                                Trilhas, simulados e webinars pensados para te levar do ENEM à universidade.
                            </p>
                        </motion.div>



                    </div>
                    <div className=" ml-6 relative z-10 space-y-4 mt-auto mb-8 text-secondary">
                        {[
                            { num: "10K+", label: "Estudantes activos" },
                            { num: "95%", label: "Taxa de aprovação" },
                            { num: "200+", label: "Aulas disponíveis" },
                        ].map((s) => (
                            <div key={s.num} className="flex items-center gap-3">
                                <span className="text-secondary font-extrabold text-xl w-16 font-sans">{s.num}</span>
                                <span className="text-white/60 text-sm font-sans">{s.label}</span>
                            </div>
                        ))}
                    </div>

                </Card>
                <Card className="bg-[#F8FAFC] border-none rounded-none w-full md:w-1/2 flex flex-col !ring-0 p-0">
                    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 lg:p-16 min-h-screen md:min-h-0">

                        
                        <motion.div
                        
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                            className="w-full max-w-md"
                        >
                            <form action="" onSubmit={(e) => sendLoginRequest(e)}>
                            <h1 className="text-2xl font-bold text-foreground mb-1 font-sans">Bem-vindo de volta 👋</h1>
                            <p className="text-black/60 mb-8 font-normal font-sans">Inicia sessão para continuar a tua jornada.</p>

                            <div className="space-y-4">
                                <div className="space-y-1.5">

                                    <label className="text-sm font-bold text-foreground font-sans">Email</label>

                                    <Input 
                                    type="email" 
                                    placeholder="seuemail@exemplo.com"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="h-11 border-2 border-slate-400 rounded-xl placeholder:text-slate-500 font-normal focus:ring-[1px] focus:ring-blue-100" />
                                
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-semibold text-foreground font-sans">Senha</label>
                                        <Link to="/recuperar-senha" className="text-xs text-secondary hover:underline font-medium font-sans">Esqueci a senha</Link>
                                    </div>
                                    <div className="relative">
                                        <Input
                                            type={showPass ? "text" : "password"}
                                            placeholder="••••••••"
                                            id="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="h-11 pr-10 border-2 border-slate-400 rounded-xl placeholder:text-slate-500 font-normal focus:ring-[1px] focus:ring-blue-100"
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 b text-muted-foreground font-sans"
                                            onClick={() => setShowPass((prev) => !prev)}
                                        >
                                            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <Button 
                                
                                    
                                className="bg-[#34B486] w-full h-11 hover:bg-[#34B486]/90  text-white font-bold rounded-xl font-sans">
                                    Entrar <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                                {Error && <p className="text-[#34B486] w-full text-center">{Error}</p>}
                            </div>

                            <p className="text-center font-normal text-sm text-muted-foreground mt-6 font-sans">
                                Não tens conta?{" "}
                                <Link to="/register" className="text-[#34B486] font-normal hover:underline font-sans">Criar conta grátis</Link>
                            </p>
                            </form>
                        </motion.div>
                        
                    </div>
                </Card>
            </div>

        </>
    );
}

export default login;