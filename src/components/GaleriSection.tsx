import React, { useState } from 'react';
import { Camera, ZoomIn, X, Calendar, Tag } from 'lucide-react';
import { GALLERY_DATA } from '../data/kdkmpData';
import { GalleryItem } from '../types';

export const GaleriSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('semua');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'semua', label: 'Semua Galeri' },
    { id: 'kegiatan', label: 'Musyawarah & Kegiatan' },
    { id: 'potensi', label: 'Potensi Sawah & Tani' },
    { id: 'umkm', label: 'UMKM & Produk Desa' },
    { id: 'fasilitas', label: 'Fasilitas Koperasi' },
  ];

  const filteredGallery = activeCategory === 'semua'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="galeri" className="py-20 bg-gray-50 dark:bg-gray-900/50 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            <span>Dokumentasi Kegiatan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Galeri <span className="text-red-600 dark:text-red-500">KDKMP Sukamaju</span>
          </h2>
          <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full" />
          <p className="text-base text-gray-600 dark:text-gray-300">
            Potret aktivitas pelayanan koperasi, musyawarah warga, panen raya petani, dan pengembangan usaha desa.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
                activeCategory === cat.id
                  ? 'bg-red-600 text-white shadow-red-600/20'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Hover Zoom Icon */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-5 h-5" />
                </div>

                {/* Top Left Category */}
                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {item.categoryLabel}
                </div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-300">
                    <Calendar className="w-3 h-3 text-red-400" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="text-base font-bold leading-snug group-hover:text-red-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 text-white space-y-4">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full backdrop-blur-md transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[65vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-h-[65vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 space-y-2">
              <div className="flex items-center gap-3">
                <span className="bg-red-600 text-white text-xs font-bold px-3 py-0.5 rounded-full uppercase">
                  {activeItem.categoryLabel}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {activeItem.date}
                </span>
              </div>
              <h3 className="text-xl font-extrabold">{activeItem.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
