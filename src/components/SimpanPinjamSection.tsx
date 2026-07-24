import React, { useState } from 'react';
import { ShieldCheck, Coins, PiggyBank, HandCoins, Calculator, Check, ArrowRight, X, Info } from 'lucide-react';
import { SERVICES_DATA } from '../data/kdkmpData';
import { ServiceItem } from '../types';

interface Props {
  onOpenRegister: () => void;
}

export const SimpanPinjamSection: React.FC<Props> = ({ onOpenRegister }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  
  // Interactive Simulator State
  const [calcAmount, setCalcAmount] = useState<number>(5000000);
  const [calcTenure, setCalcTenure] = useState<number>(12);
  const [calcType, setCalcType] = useState<'pinjaman' | 'simpanan'>('pinjaman');

  // Calculation Logic
  // Pinjaman: 0.8% flat monthly interest
  const monthlyInterestRate = 0.008; // 0.8%
  const monthlyPrincipal = calcAmount / calcTenure;
  const monthlyInterest = calcAmount * monthlyInterestRate;
  const totalMonthlyPayment = monthlyPrincipal + monthlyInterest;
  const totalRepayment = totalMonthlyPayment * calcTenure;

  // Simpanan Sukarela: 6% per annum estimated profit share
  const annualSavingsReturn = 0.06;
  const estimatedSavingsReturn = calcAmount * (annualSavingsReturn * (calcTenure / 12));
  const totalSavingsBalance = calcAmount + estimatedSavingsReturn;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7 text-red-600 dark:text-red-400" />;
      case 'Coins': return <Coins className="w-7 h-7 text-amber-600 dark:text-amber-400" />;
      case 'PiggyBank': return <PiggyBank className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />;
      case 'HandCoins': return <HandCoins className="w-7 h-7 text-blue-600 dark:text-blue-400" />;
      default: return <Coins className="w-7 h-7 text-red-600" />;
    }
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <section id="simpan-pinjam" className="py-20 bg-gray-50 dark:bg-gray-900/50 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 dark:bg-red-950/60 text-[#D62828] dark:text-red-400 text-xs font-bold uppercase tracking-widest border border-red-100 dark:border-red-900/40">
            <Coins className="w-3.5 h-3.5" />
            <span>Unit Layanan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Unit Usaha <span className="text-[#D62828] dark:text-red-500">Simpan Pinjam</span>
          </h2>
          <div className="w-16 h-1 bg-[#D62828] mx-auto rounded-full" />
          <p className="text-base text-slate-600 dark:text-slate-300">
            Fasilitas simpanan terpercaya dan pembiayaan usaha produktif bagi warga Desa Sukamaju dengan sistem transparan & bunga berkeadilan.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/50 group-hover:scale-110 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                  {service.interestRate && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                      Bunga {service.interestRate}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors mb-2">
                  {service.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.slice(0, 2).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-300">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
                  {service.minAmount || 'Syarat Mudah'}
                </span>
                <button
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-50 dark:bg-red-950/50 hover:bg-red-100 dark:hover:bg-red-900/60 px-3 py-2 rounded-xl transition-colors"
                >
                  <span>Pelajari</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Loan & Savings Calculator Box */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-gray-100 dark:border-gray-700">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-xs uppercase tracking-wider">
                <Calculator className="w-4 h-4" />
                <span>Simulasi Interaktif</span>
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                Kalkulator Simpanan & Pinjaman KDKMP
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Hitung estimasi angsuran pinjaman modal atau potensi hasil tabungan Anda secara transparan.
              </p>
            </div>

            {/* Toggle Calculator Type */}
            <div className="flex p-1 bg-gray-100 dark:bg-gray-700/60 rounded-xl">
              <button
                onClick={() => setCalcType('pinjaman')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  calcType === 'pinjaman'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                }`}
              >
                Simulasi Pinjaman
              </button>
              <button
                onClick={() => setCalcType('simpanan')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  calcType === 'simpanan'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                }`}
              >
                Simulasi Simpanan
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Calculator Controls */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Amount Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold">
                  <label className="text-gray-700 dark:text-gray-300">
                    {calcType === 'pinjaman' ? 'Jumlah Pinjaman Modal:' : 'Jumlah Deposito/Simpanan:'}
                  </label>
                  <span className="text-red-600 dark:text-red-400 font-bold text-base">
                    {formatRupiah(calcAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000000"
                  max="50000000"
                  step="500000"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-red-600 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-gray-400 font-mono">
                  <span>Rp 1.000.000</span>
                  <span>Rp 25.000.000</span>
                  <span>Rp 50.000.000</span>
                </div>
              </div>

              {/* Tenure Selection */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block">
                  Pilih Jangka Waktu (Tenor):
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 12, 24].map((m) => (
                    <button
                      key={m}
                      onClick={() => setCalcTenure(m)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        calcTenure === m
                          ? 'border-red-600 bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 shadow-sm'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300'
                      }`}
                    >
                      {m} Bulan
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  {calcType === 'pinjaman'
                    ? 'Suku bunga pinjaman produktif KDKMP Sukamaju bersifat flat 0,8% per bulan tanpa biaya administrasi tersembunyi.'
                    : 'Estimasi bagi hasil simpanan sukarela dihitung berdasarkan proyeksi kinerja unit usaha Koperasi per tahun.'}
                </p>
              </div>

            </div>

            {/* Calculator Result Box */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-lg space-y-4">
              <div className="text-xs uppercase tracking-wider font-semibold text-gray-400">
                {calcType === 'pinjaman' ? 'Estimasi Angsuran Bulanan' : 'Estimasi Total Tabungan'}
              </div>

              <div className="text-3xl sm:text-4xl font-black text-red-400">
                {calcType === 'pinjaman'
                  ? formatRupiah(totalMonthlyPayment)
                  : formatRupiah(totalSavingsBalance)}
                <span className="text-xs font-normal text-gray-300 block">
                  {calcType === 'pinjaman' ? '/ bulan selama ' + calcTenure + ' bulan' : 'setelah ' + calcTenure + ' bulan'}
                </span>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-700 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Pokok Pinjaman/Simpanan:</span>
                  <span className="font-semibold">{formatRupiah(calcAmount)}</span>
                </div>

                {calcType === 'pinjaman' ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Angsuran Pokok / Bln:</span>
                      <span className="font-semibold">{formatRupiah(monthlyPrincipal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Jasa/Bunga Koperasi (0.8%):</span>
                      <span className="font-semibold">{formatRupiah(monthlyInterest)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-slate-700 font-bold text-white">
                      <span>Total Pengembalian:</span>
                      <span className="text-emerald-400">{formatRupiah(totalRepayment)}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Estimasi Bagi Hasil SHU:</span>
                      <span className="font-semibold text-emerald-400">
                        +{formatRupiah(estimatedSavingsReturn)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={onOpenRegister}
                className="w-full mt-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>{calcType === 'pinjaman' ? 'Ajukan Pinjaman Ini' : 'Mulai Menabung'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative border border-gray-100 dark:border-gray-700">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-50 dark:bg-red-950/60 rounded-2xl">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-red-600 dark:text-red-400">Layanan Koperasi</span>
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {selectedService.fullDesc}
            </p>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Ketentuan & Fitur:</h4>
              {selectedService.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-gray-700 dark:text-gray-300">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-gray-500">
                Kategori: <strong className="text-gray-900 dark:text-white capitalize">{selectedService.category}</strong>
              </span>
              <button
                onClick={() => {
                  setSelectedService(null);
                  onOpenRegister();
                }}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition-all"
              >
                Daftar/Ajukan Layanan
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
