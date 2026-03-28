"use client";

import { useState } from "react";
import { Phone, X } from "lucide-react";

export default function EmergencyFloat() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex-col items-end gap-2">
      {expanded && (
        <div className="bg-white rounded-xl shadow-2xl p-4 w-56 border border-red-100">
          <div className="text-sm font-semibold text-[#1A1A2E] mb-1">24小时紧急热线</div>
          <a
            href="tel:400-888-9999"
            className="text-xl font-bold text-[#D42B2B] block mb-2 hover:text-[#A81E1E]"
          >
            400-888-9999
          </a>
          <p className="text-xs text-gray-500">消防紧急抢修，快速响应</p>
        </div>
      )}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-14 h-14 rounded-full bg-[#D42B2B] text-white flex items-center justify-center shadow-lg hover:bg-[#A81E1E] transition-colors"
        aria-label="紧急联系"
      >
        {expanded ? <X size={22} /> : <Phone size={22} />}
      </button>
    </div>
  );
}
