import React from 'react';
import { Target, Compass, CheckCircle2, Award, Lightbulb } from 'lucide-react';
import { VISI_MISI_DATA } from '../data/kdkmpData';

export const VisiMisiSection: React.FC = () => {
  return (
    <section id="visi-misi" className="py-20 bg-white dark:bg-gray-900 transition-colors relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 rounded-full border-8 border-red-600" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full border-8 border-red-600" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Arah & Tujuan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Visi & Misi <span className="text-red-600 dark:text-red-500">KDKMP Sukamaju</span>
          </h2>
          <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full" />
          <p className="text-base text-gray-600 dark:text-gray-300">
            Landasan strategis dalam menggerakkan roda perekonomian dan kesejahteraan seluruh warga Desa Sukamaju.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Visi Card Column */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-red-600 via-red-700 to-red-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden h-full flex flex-col justify-between group">
              <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target className="w-64 h-64 text-white" />
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-red-200 font-bold">Landasan Utama</span>
                    <h3 className="text-2xl font-black text-white">Visi Koperasi</h3>
                  </div>
                </div>

                <blockquote className="text-lg sm:text-xl font-medium leading-relaxed italic border-l-4 border-amber-300 pl-4 py-1 text-red-50">
                  "{VISI_MISI_DATA.visi}"
                </blockquote>
              </div>

              <div className="pt-8 mt-6 border-t border-white/20 flex items-center justify-between text-xs text-red-100 relative z-10">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Award className="w-4 h-4 text-amber-300" />
                  Komitmen Jangka Panjang
                </span>
                <span className="font-mono bg-white/10 px-2.5 py-1 rounded-full text-[11px]">
                  Desa Sukamaju 2026+
                </span>
              </div>
            </div>
          </div>

          {/* Misi List / Interactive Cards Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-red-600 dark:text-red-500" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                5 Pilar Misi Strategis:
              </h3>
            </div>

            {VISI_MISI_DATA.misi.map((misi) => (
              <div
                key={misi.id}
                className="p-5 sm:p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-md hover:border-red-200 dark:hover:border-red-900/50 transition-all flex items-start gap-4 group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-600 text-white font-bold text-sm shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                  0{misi.id}
                </div>
                <div className="space-y-1">
                  <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors flex items-center gap-2">
                    {misi.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {misi.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
