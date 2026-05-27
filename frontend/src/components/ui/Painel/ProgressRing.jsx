import React from "react";

export default function ProgressRing({ percentage = 0 }) {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative w-36 h-36 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Círculo de Fundo (Cinza Claro) */}
            <circle cx="50" cy="50" r={radius} stroke="#E5E7EB" strokeWidth="6" fill="transparent" />
            {/* Círculo de Progresso (Verde BridgeEd) */}
            <circle 
            cx="50" cy="50" r={radius} stroke="#2EB086" strokeWidth="6" fill="transparent" 
            strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} 
            strokeLinecap="round" className="transition-all duration-1000 ease-out" 
            />
        </svg>
        {/* Texto Central */}
        <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-extrabold text-[#1A1D29]">{percentage}%</span>
            <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Concluído</span>
        </div>
        </div>
    );
}