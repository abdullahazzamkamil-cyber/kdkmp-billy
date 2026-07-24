import React from 'react';
import { Building2, MapPin, CalendarCheck, Users, Store, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { KDKMP_INFO, PROFIL_CARDS } from '../data/kdkmpData';

export const ProfilSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      case 'CalendarCheck': return <CalendarCheck className="w-6 h-6" />;
      case 'Users': return <Users className="w-6 h-6" />;
      case 'Store': return <Store className="w-6 h-6" />;
      default: return <Building2 className="w-6 h-6" />;
    }
  };

  const statCounters = [
    { label: "Anggota Aktif", value: "540+", unit: "Warga Desa", desc: "Tergabung dalam wadah KDKMP" },
    { label: "UMKM Binaan", value: "125+", unit: "Unit Usaha", desc: "Mendapat pendampingan modal" },
    { label: "Luas Pertanian", value: "485", unit: "Hektar Sawah", desc: "Diolah petani mitra desa" },
    { label: "Unit Usaha Koperasi", value: "4", unit: "Sektor Utama", desc: "Simpan Pinjam, Waserda, Tani, Jasa" },
  ];

  return (
    <section id="profil" className="py-20 bg-gray-50 dark:bg-gray-900/50 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 dark:bg-red-950/60 text-[#D62828] dark:text-red-400 text-xs font-bold uppercase tracking-widest border border-red-100 dark:border-red-900/40">
            <Building2 className="w-3.5 h-3.5" />
            <span>Informasi KDKMP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Tentang <span className="text-[#D62828] dark:text-red-500">KDKMP Sukamaju</span>
          </h2>
          <div className="w-16 h-1 bg-[#D62828] mx-auto rounded-full" />
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
            Koperasi Desa/Kelurahan Merah Putih Sukamaju merupakan lembaga ekonomi masyarakat yang bertujuan meningkatkan kesejahteraan anggota melalui pelayanan usaha yang profesional, transparan, dan berlandaskan semangat gotong royong.
          </p>
        </div>

        {/* 5 Main Profile Information Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {PROFIL_CARDS.map((card, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all duration-200 group flex flex-col justify-between ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl ${card.color}`}>
                    {getIcon(card.icon)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300">
                    KDKMP ID #{idx + 1}
                  </span>
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-400 mb-1">
                  {card.title}
                </h3>
                <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#D62828] dark:group-hover:text-red-400 transition-colors">
                  {card.value}
                </p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{card.subtext}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Legal Status & Trust Banner */}
        <div className="bg-[#D62828] rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden mb-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-20 -mt-20 rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 -ml-10 -mb-10 rounded-full pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>Legalitas KDKMP Sukamaju</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Diakui Resmi Kementerian Hukum & HAM RI
              </h3>
              <p className="text-sm sm:text-base text-red-100 font-light leading-relaxed">
                KDKMP Sukamaju berbadan hukum resmi berdasarkan Keputusan Menteri Hukum dan Hak Asasi Manusia Nomor <strong className="font-mono text-white underline">{KDKMP_INFO.legalNumber}</strong>. Seluruh tata kelola diawasi langsung melalui Rapat Anggota Tahunan (RAT) dan Dinas Koperasi, UKM & Perdagangan Kabupaten Ciamis.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-white/20 pt-6 lg:pt-0 lg:pl-8 space-y-2">
              <span className="text-xs text-red-200 uppercase tracking-widest font-bold">Wilayah Kerja Resmi:</span>
              <span className="text-lg font-bold text-white">Desa Sukamaju</span>
              <span className="text-xs text-red-200">Kecamatan Baregbeg, Kabupaten Ciamis</span>
              <span className="text-xs text-red-200">Provinsi Jawa Barat</span>
            </div>
          </div>
        </div>

        {/* Statistics Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {statCounters.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 shadow-sm text-center space-y-1 hover:-translate-y-0.5 transition-transform"
            >
              <div className="text-2xl sm:text-4xl font-extrabold text-[#D62828] dark:text-red-500 font-mono">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
