import React from "react";

export default function KpiCard({ icon: Icon, title, value, subtitle }) {
    return (
        <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm flex flex-col justify-between">
        <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-[#EEF8F3] rounded-lg">
            <Icon className="w-5 h-5 text-[#2EB086]" />
            </div>
            <span className="text-sm font-medium text-gray-500">{title}</span>
        </div>
        <div>
            <h3 className="text-3xl font-bold text-[#1A1D29]">{value}</h3>
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
        </div>
        </div>
    );
}