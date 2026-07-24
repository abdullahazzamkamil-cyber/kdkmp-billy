import React from 'react';
import { UserPlus, CheckCircle, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';

interface Props {
  onOpenRegister: () => void;
}

export const CTASection: React.FC<Props> = ({ onOpenRegister }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white relative overflow-hidden shadow-xl">
      {/* Background Lighting Circles */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/20 shadow-md">
          <HeartHandshake className="w-4 h-4 text-amber-300" />
          <span>Mari Maju Bersama Koperasi Desa</span>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Ayo Bergabung Menjadi Anggota KDKMP Sukamaju
          </h2>
          <p className="text-base sm:text-lg text-red-100 font-light leading-relaxed">
            Nikmati kemudahan layanan keuangan desa, bagi hasil usaha (SHU) tahunan, bantuan permodalan UMKM, serta dukungan pemasaran hasil tani warga.
          </p>
        </div>

        {/* Benefits Checklist */}
        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-medium text-red-50 text-left">
          <div className="flex items-center gap-2 bg-white/10 p-3 rounded-xl border border-white/10">
            <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Hak Suara di RAT Koperasi</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 p-3 rounded-xl border border-white/10">
            <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Bagian Sisa Hasil Usaha (SHU)</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 p-3 rounded-xl border border-white/10">
            <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Pinjaman Produktif Bunga Light</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <button
            onClick={onOpenRegister}
            className="inline-flex items-center justify-center gap-3 bg-white text-red-700 hover:bg-amber-50 px-9 py-4 rounded-2xl text-base sm:text-lg font-black shadow-2xl transition-all hover:scale-105 active:scale-95 group"
          >
            <UserPlus className="w-5 h-5 text-red-600" />
            <span>Daftar Sekarang</span>
            <ArrowRight className="w-5 h-5 text-red-600 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="text-xs text-red-200 font-mono">
          Syarat Mudah: KTP Desa Sukamaju / Memiliki Usaha di Kecamatan Baregbeg
        </div>

      </div>
    </section>
  );
};
