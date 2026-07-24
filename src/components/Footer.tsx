import React from 'react';
import { Building2, MapPin, Phone, Mail, Heart, ShieldCheck, ExternalLink } from 'lucide-react';
import { KDKMP_INFO, logoImg } from '../data/kdkmpData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white p-0.5 shadow-md">
                <img
                  src={logoImg}
                  alt="Logo KDKMP Sukamaju"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-lg font-black text-white leading-none">
                  KDKMP <span className="text-red-500">Sukamaju</span>
                </h3>
                <span className="text-xs text-gray-400">
                  Koperasi Desa/Kelurahan Merah Putih
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Lembaga ekonomi resmi masyarakat Desa Sukamaju, Kecamatan Baregbeg, Kabupaten Ciamis. Berkomitmen mewujudkan kemandirian ekonomi warga melalui semangat gotong royong dan ketransparanan pengelolaan.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-400 text-[11px] font-mono border border-emerald-800/50">
                <ShieldCheck className="w-3.5 h-3.5" />
                SK: {KDKMP_INFO.legalNumber}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-medium">
              <li>
                <a href="#beranda" className="hover:text-red-400 transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#profil" className="hover:text-red-400 transition-colors">
                  Profil Koperasi & Legalitas
                </a>
              </li>
              <li>
                <a href="#visi-misi" className="hover:text-red-400 transition-colors">
                  Visi & Misi Strategis
                </a>
              </li>
              <li>
                <a href="#simpan-pinjam" className="hover:text-red-400 transition-colors">
                  Unit Simpan Pinjam & Calculator
                </a>
              </li>
              <li>
                <a href="#potensi-desa" className="hover:text-red-400 transition-colors">
                  Potensi Ekonomi Desa Sukamaju
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-red-400 transition-colors">
                  Galeri & Dokumentasi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Summary */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">
              Sekretariat KDKMP
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{KDKMP_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span className="font-mono">{KDKMP_INFO.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span>{KDKMP_INFO.contactEmail}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-gray-500 border-t border-slate-900">
              Pemerintah Desa Sukamaju, Kecamatan Baregbeg, Kabupaten Ciamis, Jawa Barat.
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-[11px] text-slate-400 font-medium italic">
            "Maju Bersama, Berdaya Bersama" — &copy; {new Date().getFullYear()} KDKMP Sukamaju. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[11px] text-slate-400">Pelayanan Aktif</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
