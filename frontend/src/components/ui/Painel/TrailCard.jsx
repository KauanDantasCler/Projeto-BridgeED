import React from "react";

export default function TrailCard({ icon: Icon, title, topics, status }) {
    return (
        <div className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between group cursor-pointer">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-50 rounded-xl text-gray-400 group-hover:text-[#2EB086] group-hover:bg-[#EEF8F3] transition-colors">
            <Icon className="w-6 h-6" />
            </div>
            <div>
            <h4 className="font-bold text-[#1A1D29] text-base">{title}</h4>
            <p className="text-xs text-gray-500 mt-1">{topics}</p>
            </div>
        </div>
        <div className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold whitespace-nowrap">
            {status}
        </div>
        </div>
    );
}