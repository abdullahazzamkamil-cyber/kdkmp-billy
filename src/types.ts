export interface ServiceItem {
  id: string;
  title: string;
  category: 'simpanan' | 'pinjaman';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  interestRate?: string;
  minAmount?: string;
  maxAmount?: string;
  features: string[];
}

export interface PotensiItem {
  id: string;
  title: string;
  category: 'pertanian' | 'hortikultura' | 'peternakan' | 'umkm' | 'perdagangan' | 'jasa';
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  imageUrl: string;
  location: string;
  stats: { label: string; value: string }[];
  featuredProduct?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'kegiatan' | 'potensi' | 'fasilitas' | 'umkm';
  categoryLabel: string;
  imageUrl: string;
  date: string;
  description: string;
}

export interface MemberFormData {
  fullName: string;
  nik: string;
  address: string;
  rtRw: string;
  phone: string;
  occupation: string;
  businessType: string;
  initialDepositType: 'pokok_wajib' | 'sukarela_tambahan';
  notes: string;
}

export interface LoanCalculation {
  amount: number;
  tenureMonths: number;
  monthlyInterestRate: number; // percentage e.g. 0.8%
  monthlyPrincipal: number;
  monthlyInterest: number;
  totalMonthlyPayment: number;
  totalInterestPaid: number;
  totalRepayment: number;
}
