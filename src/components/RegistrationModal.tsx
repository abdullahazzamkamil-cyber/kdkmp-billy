import React, { useState } from 'react';
import { X, UserCheck, ShieldCheck, Printer, Send, MessageSquare, CheckCircle2, Building, Sparkles } from 'lucide-react';
import { MemberFormData } from '../types';
import { KDKMP_INFO, logoImg } from '../data/kdkmpData';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [regId, setRegId] = useState('');

  const [formData, setFormData] = useState<MemberFormData>({
    fullName: '',
    nik: '',
    address: '',
    rtRw: '001/002',
    phone: '',
    occupation: 'Petani / Kelompok Tani',
    businessType: 'Pertanian & Perkebunan',
    initialDepositType: 'pokok_wajib',
    notes: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newRegId = `KDKMP-REG-2026-${randomNum}`;
    setRegId(newRegId);
    setSubmitted(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const getWhatsAppUrl = () => {
    const text = `Halo Pengurus KDKMP Sukamaju,%0A%0ASaya ingin mengonfirmasi Pendaftaran Anggota Baru secara Daring:%0A- *No. Registrasi*: ${regId}%0A- *Nama Lengkap*: ${formData.fullName}%0A- *NIK*: ${formData.nik}%0A- *Alamat*: ${formData.address} (RT/RW ${formData.rtRw})%0A- *Pekerjaan/Usaha*: ${formData.occupation} (${formData.businessType})%0A- *No. WA*: ${formData.phone}%0A%0AMohon petunjuk untuk langkah selanjutnya. Terima kasih!`;
    return `https://wa.me/6281234567890?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 dark:border-gray-700 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          /* FORM STATE */
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 dark:border-gray-700 pb-4">
              <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">Formulir Resmi Daring</span>
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">Pendaftaran Anggota KDKMP</h3>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Nama Lengkap (Sesuai KTP) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    NIK (16 Digit KTP) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nik"
                    required
                    maxLength={16}
                    placeholder="3207xxxxxxxxxxxx"
                    value={formData.nik}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Alamat Dusun / Jalan <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="Contoh: Dusun Sukamaju Tengah"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    RT / RW <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="rtRw"
                    required
                    placeholder="002/004"
                    value={formData.rtRw}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Nomor WhatsApp / Telepon <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="081234567890"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Pekerjaan / Bidang Usaha
                  </label>
                  <select
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Petani / Kelompok Tani">Petani / Kelompok Tani</option>
                    <option value="Pelaku UMKM / Pedagang">Pelaku UMKM / Pedagang</option>
                    <option value="Peternak Sapi/Kambing">Peternak Sapi / Kambing</option>
                    <option value="Wiraswasta / Jasa">Wiraswasta / Jasa</option>
                    <option value="PNS / Perangkat Desa">PNS / Perangkat Desa</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>

              {/* Deposit Plan */}
              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 space-y-2">
                <div className="text-xs font-bold text-red-900 dark:text-red-200 flex items-center justify-between">
                  <span>Paket Simpanan Awal Sah Anggota:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">Rp 125.000</span>
                </div>
                <p className="text-[11px] text-red-800 dark:text-red-300">
                  Rincian: Simpanan Pokok Rp 100.000 (1x) + Simpanan Wajib Bulan I Rp 25.000. Dapat disetorkan secara tunai di kantor KDKMP atau via Transfer setelah konfirmasi.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-xl transition-all"
              >
                Kirim Formulir Pendaftaran
              </button>
            </form>
          </div>
        ) : (
          /* SUCCESS PRINTABLE SLIP STATE */
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Pendaftaran Berhasil Diterima!</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Bukti Pendaftaran Anggota Koperasi Desa Merah Putih Sukamaju
              </p>
            </div>

            {/* Registration Receipt Badge */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 text-left space-y-4 print:p-8">
              <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <img src={logoImg} alt="Logo" className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" />
                  <span className="font-bold text-xs text-gray-900 dark:text-white">KDKMP Sukamaju</span>
                </div>
                <span className="font-mono text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950 px-2.5 py-1 rounded-md">
                  {regId}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-400 block">Nama Anggota:</span>
                  <strong className="text-gray-900 dark:text-white font-semibold">{formData.fullName}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">NIK:</span>
                  <strong className="text-gray-900 dark:text-white font-mono">{formData.nik}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Alamat Dusun:</span>
                  <strong className="text-gray-900 dark:text-white">{formData.address} (RT/RW {formData.rtRw})</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Nomor WhatsApp:</span>
                  <strong className="text-gray-900 dark:text-white font-mono">{formData.phone}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Pekerjaan/Usaha:</span>
                  <strong className="text-gray-900 dark:text-white">{formData.occupation}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block">Simpanan Awal:</span>
                  <strong className="text-emerald-600 dark:text-emerald-400">Rp 125.000 (Pokok + Wajib)</strong>
                </div>
              </div>

              <div className="text-[10px] text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-800">
                *Simpan bukti digital ini dan tunjukkan ke Pengurus KDKMP Sukamaju di Jl. Raya Baregbeg No. 45.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konfirmasi via WhatsApp</span>
              </a>

              <button
                onClick={handlePrint}
                className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak / Simpan Bukti</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
