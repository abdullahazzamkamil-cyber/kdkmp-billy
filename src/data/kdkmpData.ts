import { ServiceItem, PotensiItem, GalleryItem } from '../types';
import logoImg from '../assets/images/kdkmp_logo_1784857768213.jpg';
import heroBgImg from '../assets/images/kdkmp_hero_bg_1784857780093.jpg';

export { logoImg, heroBgImg };

export const KDKMP_INFO = {
  name: "Koperasi Desa/Kelurahan Merah Putih Sukamaju",
  shortName: "KDKMP Sukamaju",
  tagline: "Bersama Membangun Ekonomi Desa yang Mandiri, Sejahtera, dan Berkelanjutan",
  legalNumber: "AHU-0012849.AH.01.26 TAHUN 2021",
  address: "Jl. Raya Baregbeg No. 45, Desa Sukamaju, Kecamatan Baregbeg, Kabupaten Ciamis, Jawa Barat 46251",
  foundedYear: "2021",
  totalMembers: "540+ Anggota Aktif",
  villageArea: "485 Hektar",
  villagePopulation: "4.820 Jiwa",
  totalUmkm: "125+ UMKM Binaan",
  contactPhone: "+62 812-3456-7890",
  contactEmail: "kdkmp.sukamaju@ciamiskab.go.id",
  workingHours: "Senin - Sabtu: 08.00 - 16.00 WIB",
  googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31665.342418047057!2d108.33!3d-7.31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f5195e7c1ebf9%3A0x501e8f1fc292cc0!2sBaregbeg%2C%20Ciamis%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
};

export const PROFIL_CARDS = [
  {
    title: "Nama Resmi Koperasi",
    value: "KDKMP Sukamaju",
    subtext: "Koperasi Desa/Kelurahan Merah Putih",
    icon: "Building2",
    color: "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
  },
  {
    title: "Alamat Operasional",
    value: "Jl. Raya Baregbeg No. 45",
    subtext: "Desa Sukamaju, Kec. Baregbeg, Ciamis",
    icon: "MapPin",
    color: "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
  },
  {
    title: "Tahun Berdiri & Legalitas",
    value: "Tahun 2021",
    subtext: "Sk Legalitas: " + KDKMP_INFO.legalNumber,
    icon: "CalendarCheck",
    color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
  },
  {
    title: "Jumlah Anggota",
    value: "540+ Anggota",
    subtext: "Masyarakat & Pelaku Usaha Desa",
    icon: "Users",
    color: "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
  },
  {
    title: "Bidang Usaha Utama",
    value: "Simpan Pinjam & Serba Usaha",
    subtext: "Sembako Waserda, Hasil Tani & UMKM",
    icon: "Store",
    color: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
  }
];

export const VISI_MISI_DATA = {
  visi: "Menjadi koperasi desa yang modern, sehat, mandiri, profesional, dan terpercaya dalam meningkatkan kesejahteraan anggota serta mendorong pertumbuhan ekonomi Desa Sukamaju.",
  misi: [
    {
      id: 1,
      title: "Pelayanan Profesional",
      desc: "Memberikan pelayanan koperasi yang profesional, transparan, cepat, dan berbasis digital untuk kenyamanan seluruh anggota."
    },
    {
      id: 2,
      title: "Simpan Pinjam Sehat",
      desc: "Mengembangkan unit usaha simpan pinjam yang sehat, berkeadilan, dan terjangkau guna mencegah praktik rentenir di lingkungan desa."
    },
    {
      id: 3,
      title: "Pemberdayaan UMKM & Pertanian",
      desc: "Mendukung permodalan, pengolahan, dan pemasaran produk UMKM lokal serta hasil panen komoditas pertanian Desa Sukamaju."
    },
    {
      id: 4,
      title: "Peningkatan Kapasitas SDM",
      desc: "Meningkatkan kualitas SDM anggota melalui pelatihan kewirausahaan, pengelolaan keuangan keluarga, dan literasi digital."
    },
    {
      id: 5,
      title: "Kemitraan Strategis",
      desc: "Menjalin kerja sama saling menguntungkan dengan pemerintah daerah, BUMDes, instansi perbankan, dan dunia usaha nasional."
    }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "simpanan-pokok",
    title: "Simpanan Pokok",
    category: "simpanan",
    shortDesc: "Setoran modal awal anggota saat pertama kali mendaftar sebagai bukti keanggotaan sah.",
    fullDesc: "Simpanan Pokok adalah jumlah uang yang wajib dibayarkan oleh calon anggota pada saat mengajukan permohonan menjadi anggota KDKMP Sukamaju. Simpanan ini tidak dapat diambil selama menjadi anggota dan menjadi bagian modal pendirian koperasi.",
    iconName: "ShieldCheck",
    minAmount: "Rp 100.000 (Satu Kali)",
    features: [
      "Setoran wajib satu kali saat awal pendaftaran",
      "Menjadi bukti keabsahan hak suara dalam RAT Koperasi",
      "Mendapatkan alokasi Sisa Hasil Usaha (SHU) tahunan",
      "Dijamin keamanan dan ketransparanan pengelolaannya"
    ]
  },
  {
    id: "simpanan-wajib",
    title: "Simpanan Wajib",
    category: "simpanan",
    shortDesc: "Setoran rutin setiap bulan dari anggota untuk memperkuat modal usaha koperasi desa.",
    fullDesc: "Simpanan Wajib dipungut dari setiap anggota pada periode bulanan guna memastikan pertumbuhan permodalan koperasi dalam menyalurkan pembiayaan usaha warga desa.",
    iconName: "Coins",
    minAmount: "Rp 25.000 / Bulan",
    features: [
      "Pembayaran dapat dilakukan tunai atau via transfer bank/QRIS",
      "Memperbesar kontribusi anggota dalam pembagian SHU",
      "Tersedia laporan mutasi simpanan berkala transparan",
      "Dapat dijadikan agunan pinjaman produktif internal"
    ]
  },
  {
    id: "simpanan-sukarela",
    title: "Simpanan Sukarela",
    category: "simpanan",
    shortDesc: "Tabungan fleksibel warga desa yang dapat disetor dan ditarik sewaktu-waktu dengan bagi hasil bersaing.",
    fullDesc: "Program tabungan fleksibel untuk anggota yang ingin mengendapkan dana simpanan harian/pendidikan/harapan tua dengan imbal hasil atau bagi hasil usaha koperasi yang menarik.",
    iconName: "PiggyBank",
    minAmount: "Setoran Bebas (Mulai Rp 10.000)",
    features: [
      "Bebas biaya administrasi bulanan",
      "Dapat ditarik sewaktu-waktu di kantor KDKMP Sukamaju",
      "Mendapatkan bagi hasil bulanan yang kompetitif",
      "Fasilitas transfer antar-anggota gratis"
    ]
  },
  {
    id: "pinjaman-produktif",
    title: "Pinjaman Produktif",
    category: "pinjaman",
    shortDesc: "Pembiayaan modal kerja & alat pertanian/UMKM dengan bunga/jasa sangat ringan dan tanpa jeratan rentenir.",
    fullDesc: "Pinjaman khusus anggota untuk kebutuhan produktif seperti pembelian pupuk, bibit unggul, modal barang dagangan UMKM, maupun peremajaan alat usaha masyarakat Desa Sukamaju.",
    iconName: "HandCoins",
    interestRate: "0,8% Flat / Bulan",
    minAmount: "Rp 1.000.000",
    maxAmount: "Rp 50.000.000",
    features: [
      "Proses cepat & syarat mudah khusus warga ber-KTP Sukamaju",
      "Pilihan tenor fleksibel: 3, 6, 12, hingga 24 bulan",
      "Bunga ringan dan bebas biaya tersembunyi",
      "Pendampingan usaha & pembinaan dari pengurus Koperasi"
    ]
  }
];

export const POTENSI_DATA: PotensiItem[] = [
  {
    id: "pot-1",
    title: "Pertanian Padi Organik",
    category: "pertanian",
    categoryLabel: "Pertanian",
    shortDesc: "Komoditas padi unggulan Desa Sukamaju dengan sistem irigasi teknis dan pupuk organik ramah lingkungan.",
    fullDesc: "Desa Sukamaju memiliki hamparan sawah produktif seluas 210 hektar. KDKMP memfasilitasi pengadaan pupuk organik, sarana produksi pertanian (saprodi), serta penyerapan gabah hasil panen petani lokal dengan harga yang adil.",
    iconName: "Wheat",
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    location: "Dusun Sukamaju Tengah & Dusun Sukasari",
    stats: [
      { label: "Luas Lahan", value: "210 Hektar" },
      { label: "Produksi/Tahun", value: "1.400 Ton Gabah" },
      { label: "Petani Tergabung", value: "180 Petani" }
    ],
    featuredProduct: "Beras Merah Putih Sukamaju Organik"
  },
  {
    id: "pot-2",
    title: "Hortikultura Sayur & Buah",
    category: "hortikultura",
    categoryLabel: "Hortikultura",
    shortDesc: "Budidaya cabai merah, cabai rawit, melon emas, dan jamur tiram kualitas pasar modern.",
    fullDesc: "Grup tani wanita dan pemuda tani Desa Sukamaju aktif membudidayakan tanaman hortikultura bernilai ekonomi tinggi. Koperasi membantu pemasaran ke pasar induk Ciamis dan minimarket kemitraan.",
    iconName: "Sprout",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb12765?auto=format&fit=crop&w=800&q=80",
    location: "Dusun Mekarsari",
    stats: [
      { label: "Kelompok Tani", value: "8 Poktan" },
      { label: "Panen Rutin", value: "Mingguan" },
      { label: "Pasar Utama", value: "Ciamis & Tasikmalaya" }
    ],
    featuredProduct: "Cabai Segar & Jamur Tiram Baglog"
  },
  {
    id: "pot-3",
    title: "Peternakan Sapi & Kambing",
    category: "peternakan",
    categoryLabel: "Peternakan",
    shortDesc: "Sentra peternakan sapi potong dan kambing etawa dengan sistem pakan terpadu berbasis limbah pertanian.",
    fullDesc: "KDKMP Sukamaju memfasilitasi program pembiayaan induk ternak dan pemasaran pakan konsentrat hemat. Peternak lokal dipandu mengelola kotoran menjadi biogas dan pupuk kandang berkualitas.",
    iconName: "Beef",
    imageUrl: "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80",
    location: "Dusun Cikaso Sukamaju",
    stats: [
      { label: "Populasi Sapi", value: "120 Ekor" },
      { label: "Populasi Kambing", value: "350 Ekor" },
      { label: "Olahan Sampingan", value: "Pupuk Organik Padat" }
    ],
    featuredProduct: "Susu Kambing Etawa & Daging Segar"
  },
  {
    id: "pot-4",
    title: "Kerajinan Bambu & Kuliner UMKM",
    category: "umkm",
    categoryLabel: "UMKM",
    shortDesc: "Produk kerajinan anyaman bambu artistik, keripik pisang renyah, dan olahan sale pisang khas Ciamis.",
    fullDesc: "Pelaku UMKM di Desa Sukamaju memproduksi aneka souvenir bambu ramah lingkungan dan makanan olahan kemasan higienis yang disalurkan melalui Toko Waserda KDKMP dan marketplace digital.",
    iconName: "ShoppingBag",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    location: "Seluruh Wilayah Desa Sukamaju",
    stats: [
      { label: "UMKM Aktif", value: "125+ Unit" },
      { label: "Varian Produk", value: "45 Jenis" },
      { label: "Sertifikasi Halal", value: "85% Terverifikasi" }
    ],
    featuredProduct: "Sale Pisang & Anyaman Bambu Sukamaju"
  },
  {
    id: "pot-5",
    title: "Waserda & Perdagangan Sembako",
    category: "perdagangan",
    categoryLabel: "Perdagangan",
    shortDesc: "Pusat grosir dan eceran sembako murah berkeadilan untuk memenuhi kebutuhan harian warga desa.",
    fullDesc: "Unit Toko Waserda KDKMP Sukamaju menyediakan beras, minyak goreng, gula, pupuk, dan perlengkapan rumah tangga dengan harga bersaing. Warga anggota menikmati diskon khusus dan poin SHU belanja.",
    iconName: "Store",
    imageUrl: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80",
    location: "Gedung KDKMP Jl. Raya Baregbeg No. 45",
    stats: [
      { label: "Omset Bulanan", value: "Rp 180 Juta+" },
      { label: "Jenis Item", value: "500+ Barang" },
      { label: "Diskon Anggota", value: "Hingga 5%" }
    ],
    featuredProduct: "Paket Sembako Murah Merah Putih"
  },
  {
    id: "pot-6",
    title: "Jasa Logistik & Digital Desa",
    category: "jasa",
    categoryLabel: "Jasa",
    shortDesc: "Layanan pembayaran PPOB (Listrik, Pulsa, BPJS), PBB, dan armada angkutan hasil tani desa.",
    fullDesc: "Layanan agen resmi pembayaran tagihan bulanan dan angkutan barang hasil bumi dari sawah langsung menuju pasar target. Memudahkan warga berstransaksi tanpa harus pergi jauh ke kota.",
    iconName: "Truck",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    location: "Loket Pelayanan KDKMP Sukamaju",
    stats: [
      { label: "Transaksi/Bulan", value: "3.200 Transaksi" },
      { label: "Armada Angkut", value: "4 Unit Pick-up" },
      { label: "Loket Layanan", value: "3 Counter" }
    ],
    featuredProduct: "Loket Digital KDKMP Pay"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Musyawarah Anggota Tahunan (RAT) KDKMP",
    category: "kegiatan",
    categoryLabel: "Kegiatan",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    date: "15 Januari 2026",
    description: "Pelaksanaan Rapat Anggota Tahunan (RAT) penetapan laporan keuangan dan pembagian Sisa Hasil Usaha (SHU) tahun buku 2025."
  },
  {
    id: "gal-2",
    title: "Panen Raya Padi Organik Baregbeg",
    category: "potensi",
    categoryLabel: "Potensi Desa",
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    date: "28 Februari 2026",
    description: "Para petani Desa Sukamaju bersama pengurus KDKMP merayakan panen raya padi organik dengan hasil melimpah."
  },
  {
    id: "gal-3",
    title: "Pelatihan Kewirausahaan & Kemasan UMKM",
    category: "umkm",
    categoryLabel: "UMKM Binaan",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    date: "10 Maret 2026",
    description: "Bimbingan teknis peningkatan mutu kemasan produk olahan lokal agar mampu menembus pasar ritel modern."
  },
  {
    id: "gal-4",
    title: "Gedung Layanan Operasional KDKMP Sukamaju",
    category: "fasilitas",
    categoryLabel: "Fasilitas",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    date: "12 April 2026",
    description: "Suasana depan kantor pelayanan simpan pinjam dan Waserda KDKMP di Jl. Raya Baregbeg No. 45 Sukamaju."
  },
  {
    id: "gal-5",
    title: "Penyaluran Pinjaman Modal Usaha Petani",
    category: "kegiatan",
    categoryLabel: "Kegiatan",
    imageUrl: "https://images.unsplash.com/photo-1556742049-0a67dd223591?auto=format&fit=crop&w=800&q=80",
    date: "02 Mei 2026",
    description: "Penyerahan akad pinjaman modal produktif tanpa agunan berat kepada kelompok tani binaan koperasi."
  },
  {
    id: "gal-6",
    title: "Pameran Produk Unggulan Desa Ciamis",
    category: "umkm",
    categoryLabel: "UMKM Binaan",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    date: "18 Juni 2026",
    description: "KDKMP Sukamaju menampilkan aneka kerajinan bambu dan makanan khas Sukamaju pada Expo Kabupaten Ciamis."
  }
];

export const TESTIMONIALS_DATA = [
  {
    name: "H. Ahmad Subagja",
    role: "Petani Padi Sukamaju",
    comment: "Sejak bergabung dengan KDKMP Sukamaju, pasokan pupuk jadi lancar dan hasil panen dibeli dengan harga pantas. Pinjaman produktifnya sangat membantu tanpa modal berbelit.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Ibu Siti Rohmah",
    role: "Pelaku UMKM Keripik Pisang",
    comment: "Toko Waserda Koperasi membantu memasarkan produk keripik saya ke mana-mana. SHU tiap akhir tahun lumayan banget buat tambahan modal sekolah anak.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Dede Hermawan",
    role: "Pengusaha Kambing Etawa",
    comment: "Pelayanan pengurus KDKMP sangat ramah dan transparan. Semua pencatatan simpanan bisa dicek jelas. Bangga punya koperasi desa yang modern!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];

export const FAQ_DATA = [
  {
    question: "Siapa saja yang boleh menjadi anggota KDKMP Sukamaju?",
    answer: "Seluruh warga yang berdomisili atau memiliki usaha/kegiatan ekonomi di wilayah Desa Sukamaju, Kecamatan Baregbeg, Kabupaten Ciamis dan memenuhi kriteria keanggotaan."
  },
  {
    question: "Berapa biaya awal untuk menjadi anggota resmi?",
    answer: "Calon anggota membayar Simpanan Pokok sebesar Rp 100.000 (sekali seumur hidup) dan Simpanan Wajib bulan pertama sebesar Rp 25.000."
  },
  {
    question: "Bagaimana cara mengajukan pinjaman modal usaha?",
    answer: "Anggota aktif yang telah mendaftar minimal 1 bulan dapat mengajukan pinjaman produktif melalui kantor KDKMP atau mengisi formulir pendaftaran daring di website ini."
  },
  {
    question: "Kapan pembagian Sisa Hasil Usaha (SHU) dilaksanakan?",
    answer: "SHU dibagikan setiap tahun sekali setelah pelaksanaan Rapat Anggota Tahunan (RAT) berdasarkan besarnya kontribusi simpanan dan transaksi anggota."
  }
];
