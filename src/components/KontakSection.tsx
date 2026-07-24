import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Building2 } from 'lucide-react';
import { KDKMP_INFO } from '../data/kdkmpData';

export const KontakSection: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setContactData({ name: '', phone: '', subject: '', message: '' });
    }, 5000);
  };

  return (
    <section id="kontak" className="py-20 bg-white dark:bg-gray-900 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-semibold uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5" />
            <span>Layanan Informasi Warga</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Hubungi Pengurus <span className="text-red-600 dark:text-red-500">KDKMP Sukamaju</span>
          </h2>
          <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full" />
          <p className="text-base text-gray-600 dark:text-gray-300">
            Kantor sekretariat kami terbuka untuk pelayanan anggota, konsultasi pinjaman usaha, dan informasi kemitraan desa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Left Info Cards Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Address */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-red-600 text-white rounded-xl shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
                  Alamat Kantor
                </h3>
                <p className="text-sm font-semibold text-gray-900 dark:text-white leading-snug">
                  {KDKMP_INFO.address}
                </p>
              </div>
            </div>

            {/* Phone / WA */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-red-600 text-white rounded-xl shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
                  Telepon & WhatsApp
                </h3>
                <a
                  href={`https://wa.me/6281234567890`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-red-600 dark:text-red-400 hover:underline block"
                >
                  {KDKMP_INFO.contactPhone}
                </a>
                <span className="text-xs text-gray-500">Respon Cepat Jam Kerja</span>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-red-600 text-white rounded-xl shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
                  Email Resmi
                </h3>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {KDKMP_INFO.contactEmail}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-red-600 text-white rounded-xl shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
                  Jam Operasional Pelayanan
                </h3>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {KDKMP_INFO.workingHours}
                </p>
              </div>
            </div>

          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7 bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700/60 shadow-sm space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Kirim Pesan / Pertanyaan
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Isi formulir di bawah ini untuk menyampaikan masukan, permohonan informasi, atau konsultasi usaha.
              </p>
            </div>

            {formSent && (
              <div className="p-4 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 rounded-2xl flex items-center gap-3 text-xs font-semibold animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Pesan Anda telah berhasil terkirim ke pengurus KDKMP. Terima kasih!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Nama Anda
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama lengkap"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    No. WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="081234567890"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                  Subjek / Topik
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pertanyaan Syarat Pinjaman Produktif"
                  value={contactData.subject}
                  onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                  Isi Pesan
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tuliskan pesan atau pertanyaan Anda secara rinci..."
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan Ke Pengurus</span>
              </button>
            </form>
          </div>

        </div>

        {/* Google Maps Embed Section */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700 relative h-96">
          <iframe
            title="Lokasi KDKMP Sukamaju Baregbeg Ciamis"
            src={KDKMP_INFO.googleMapsUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full filter contrast-105"
          />
          <div className="absolute top-4 left-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-red-600" />
            <span>Peta Lokasi Kantor KDKMP Sukamaju</span>
          </div>
        </div>

      </div>
    </section>
  );
};
