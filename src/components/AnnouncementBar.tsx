import React from 'react';
import { Megaphone, ArrowRight } from 'lucide-react';

interface Props {
  onOpenRegister: () => void;
}

export const AnnouncementBar: React.FC<Props> = ({ onOpenRegister }) => {
  return (
    <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white text-xs sm:text-sm py-2 px-4 shadow-inner relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="inline-flex items-center justify-center p-1 bg-white/20 rounded-full animate-pulse shrink-0">
            <Megaphone className="w-3.5 h-3.5 text-white" />
          </span>
          <p className="truncate font-medium">
            <span className="font-bold underline decoration-red-300">Pengumuman:</span> Pendaftaran Anggota Baru KDKMP Sukamaju Periode 2026 Telah Dibuka!
          </p>
        </div>
        <button
          onClick={onOpenRegister}
          className="shrink-0 inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white px-3 py-0.5 rounded-full text-xs font-semibold backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
        >
          <span>Daftar Daring</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
