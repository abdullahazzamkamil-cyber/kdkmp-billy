import React, { useState } from 'react';
import { Wheat, Sprout, Beef, ShoppingBag, Store, Truck, Filter, MapPin, ArrowUpRight, X, Layers } from 'lucide-react';
import { POTENSI_DATA, KDKMP_INFO } from '../data/kdkmpData';
import { PotensiItem } from '../types';

export const PotensiDesaSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('semua');
  const [selectedPotensi, setSelectedPotensi] = useState<PotensiItem | null>(null);

  const categories = [
    { id: 'semua', label: 'Semua Potensi' },
    { id: 'pertanian', label: '🌾 Pertanian' },
    { id: 'hortikultura', label: '🌿 Hortikultura' },
    { id: 'peternakan', label: '🐄 Peternakan' },
    { id: 'umkm', label: '🛒 UMKM' },
    { id: 'perdagangan', label: '🏪 Perdagangan' },
    { id: 'jasa', label: '🤝 Jasa' },
  ];

  const filteredPotensi = activeTab === 'semua'
    ? POTENSI_DATA
    : POTENSI_DATA.filter((item) => item.category === activeTab);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wheat': return <Wheat className="w-5 h-5 text-amber-600" />;
      case 'Sprout': return <Sprout className="w-5 h-5 text-emerald-600" />;
      case 'Beef': return <Beef className="w-5 h-5 text-red-600" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-purple-600" />;
      case 'Store': return <Store className="w-5 h-5 text-blue-600" />;
      case 'Truck': return <Truck className="w-5 h-5 text-indigo-600" />;
      default: return <Wheat className="w-5 h-5 text-red-600" />;
    }
  };

  return (
    <section id="potensi-desa" className="py-20 bg-white dark:bg-gray-900 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 dark:bg-red-950/60 text-[#D62828] dark:text-red-400 text-xs font-bold uppercase tracking-widest border border-red-100 dark:border-red-900/40">
            <Sprout className="w-3.5 h-3.5" />
            <span>Potensi Unggulan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Potensi Ekonomi <span className="text-[#D62828] dark:text-red-500">Desa Sukamaju</span>
          </h2>
          <div className="w-16 h-1 bg-[#D62828] mx-auto rounded-full" />
          <p className="text-base text-slate-600 dark:text-slate-300">
            Enam sektor komoditas unggulan masyarakat Desa Sukamaju, Kecamatan Baregbeg, Ciamis yang didukung pembiayaan dan kemitraan KDKMP.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
                activeTab === cat.id
                  ? 'bg-red-600 text-white shadow-red-600/20'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid 6 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredPotensi.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPotensi(item)}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:-translate-y-1.5"
            >
              <div>
                {/* Image Container with Zoom */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Category Pill Top Left */}
                  <span className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-800 dark:text-white flex items-center gap-1.5 shadow-md">
                    {getIcon(item.iconName)}
                    <span>{item.categoryLabel}</span>
                  </span>

                  {/* Title over image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-extrabold group-hover:text-red-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2">
                    {item.shortDesc}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  {/* Key Stat Badges */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {item.stats.slice(0, 2).map((s, i) => (
                      <div key={i} className="bg-gray-50 dark:bg-gray-700/50 p-2.5 rounded-xl text-center">
                        <div className="text-xs font-bold text-gray-900 dark:text-white">{s.value}</div>
                        <div className="text-[10px] text-gray-500 dark:text-gray-400">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between text-xs font-bold text-red-600 dark:text-red-400 group-hover:text-red-700">
                <span>Lihat Rincian Potensi</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Village Demographics & Statistics Counter Section */}
        <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-800 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Statistik Wilayah & Komoditas Desa Sukamaju
            </h3>
            <p className="text-xs sm:text-sm text-red-100">
              Data spasial dan demografi resmi Kecamatan Baregbeg, Kabupaten Ciamis.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="text-3xl sm:text-5xl font-black text-amber-300 mb-1">
                {KDKMP_INFO.villageArea}
              </div>
              <div className="text-xs sm:text-sm font-bold">Luas Wilayah Desa</div>
              <div className="text-[11px] text-red-200 mt-1">Sawah & Pemukiman</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="text-3xl sm:text-5xl font-black text-white mb-1">
                {KDKMP_INFO.villagePopulation}
              </div>
              <div className="text-xs sm:text-sm font-bold">Jumlah Penduduk</div>
              <div className="text-[11px] text-red-200 mt-1">8 Kedusunan</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="text-3xl sm:text-5xl font-black text-amber-300 mb-1">
                {KDKMP_INFO.totalUmkm}
              </div>
              <div className="text-xs sm:text-sm font-bold">UMKM Terdaftar</div>
              <div className="text-[11px] text-red-200 mt-1">Kuliner & Kerajinan</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="text-3xl sm:text-4xl font-black text-white mb-1">
                Padi & Bambu
              </div>
              <div className="text-xs sm:text-sm font-bold">Potensi Unggulan</div>
              <div className="text-[11px] text-red-200 mt-1">Komoditas Ekspor Ciamis</div>
            </div>
          </div>
        </div>

      </div>

      {/* Potensi Detail Modal */}
      {selectedPotensi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative border border-gray-100 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedPotensi(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 rounded-2xl overflow-hidden -mx-2 -mt-2">
              <img
                src={selectedPotensi.imageUrl}
                alt={selectedPotensi.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-xs font-bold uppercase tracking-wider bg-red-600 px-3 py-1 rounded-full mb-2 inline-block">
                  {selectedPotensi.categoryLabel}
                </span>
                <h3 className="text-2xl font-extrabold">{selectedPotensi.title}</h3>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {selectedPotensi.fullDesc}
            </p>

            <div className="space-y-3 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-2xl">
              <h4 className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">Statistik Komoditas:</h4>
              <div className="grid grid-cols-3 gap-3">
                {selectedPotensi.stats.map((s, idx) => (
                  <div key={idx} className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-600 text-center">
                    <div className="text-sm font-black text-red-600 dark:text-red-400">{s.value}</div>
                    <div className="text-[10px] text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {selectedPotensi.featuredProduct && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
                <span>Produk Unggulan Binaan:</span>
                <strong className="font-bold text-amber-800 dark:text-amber-300">{selectedPotensi.featuredProduct}</strong>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedPotensi(null)}
                className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold px-6 py-2.5 rounded-xl"
              >
                Tutup Modal
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
