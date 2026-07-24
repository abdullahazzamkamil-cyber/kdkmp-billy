import React from 'react';
import { ArrowRight, UserPlus, ShieldCheck, Users, Landmark, Award } from 'lucide-react';
import { heroBgImg, KDKMP_INFO } from '../data/kdkmpData';

interface HeroProps {
  onOpenRegister: () => void;
  onScrollToProfil: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({ onOpenRegister, onScrollToProfil }) => {
  return (
    <section id="beranda" className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-slate-900 pt-10 pb-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImg}
          alt="Suasana Desa Sukamaju Ciamis"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 animate-fade-in"
          referrerPolicy="no-referrer"
        />
        {/* Gradient Overlay Red White Tone */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-red-950/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      {/* Decorative Red Accent Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-red-800/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Hero Text Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Government Badge Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-[0.2em] shadow-lg animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
              <span className="text-red-200">Ciamis, Jawa Barat</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Bersama Membangun <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-100 via-white to-red-200">
                Ekonomi Desa Mandiri
              </span>
            </h1>

            {/* Subtitle Description */}
            <p className="text-base sm:text-lg text-red-100 max-w-2xl font-normal leading-relaxed">
              Koperasi Desa Merah Putih Sukamaju berkomitmen pada kesejahteraan anggota melalui pelayanan profesional, transparan, dan semangat gotong royong.
            </p>

            {/* Call to Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenRegister}
                className="inline-flex items-center justify-center gap-2.5 bg-[#D62828] hover:bg-red-700 text-white px-7 py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <UserPlus className="w-4 h-4" />
                <span>Daftar Anggota</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={onScrollToProfil}
                className="inline-flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-900 text-white border border-slate-700 backdrop-blur-md px-6 py-3.5 rounded-xl text-sm font-bold transition-all"
              >
                <Landmark className="w-4 h-4 text-red-400" />
                <span>Pelajari Visi Kami</span>
              </button>
            </div>

            {/* Feature Highlights Pills */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-gray-300">
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">Badan Hukum AHU</div>
                  <div className="text-[11px] text-gray-400">Resmi Kementerian</div>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                <Users className="w-5 h-5 text-red-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">540+ Anggota</div>
                  <div className="text-[11px] text-gray-400">Aktif & Berdaya</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2 bg-white/5 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                <Award className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">SHU Transparan</div>
                  <div className="text-[11px] text-gray-400">Laporan Akuntabel</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Floating Info Card Preview */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="bg-white/10 dark:bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-2xl relative">
              
              {/* Badge Top */}
              <div className="absolute -top-3 right-6 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                Koperasi Merah Putih
              </div>

              <div className="space-y-4 text-white">
                <div className="text-xs uppercase tracking-wider font-semibold text-red-300">
                  Layanan Unggulan Desa
                </div>
                <h3 className="text-xl font-bold">
                  Simpan Pinjam & Usaha Bersama Sukamaju
                </h3>
                <p className="text-xs text-gray-200 leading-relaxed">
                  Memberikan akses permodalan usaha pertanian, peternakan, dan UMKM dengan asas kekeluargaan dan bebas riba/rentenir.
                </p>

                <div className="pt-2 space-y-2">
                  <div className="flex items-center justify-between text-xs py-2 border-b border-white/10">
                    <span className="text-gray-300">Nomor SK Kemenkumham</span>
                    <span className="font-mono text-white font-semibold">AHU-0012849</span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-2 border-b border-white/10">
                    <span className="text-gray-300">Bunga Pinjaman Produktif</span>
                    <span className="font-semibold text-emerald-300">0.8% / Bulan (Flat)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs py-2">
                    <span className="text-gray-300">Sisa Hasil Usaha (SHU)</span>
                    <span className="font-semibold text-amber-300">Dibagi Setiap RAT</span>
                  </div>
                </div>

                <button
                  onClick={onOpenRegister}
                  className="w-full mt-2 bg-white text-red-700 hover:bg-red-50 font-bold py-2.5 px-4 rounded-xl text-xs shadow-md transition-all text-center"
                >
                  Gabung Sekarang
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
