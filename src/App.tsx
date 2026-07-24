import React, { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfilSection } from './components/ProfilSection';
import { VisiMisiSection } from './components/VisiMisiSection';
import { SimpanPinjamSection } from './components/SimpanPinjamSection';
import { PotensiDesaSection } from './components/PotensiDesaSection';
import { GaleriSection } from './components/GaleriSection';
import { CTASection } from './components/CTASection';
import { KontakSection } from './components/KontakSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { RegistrationModal } from './components/RegistrationModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('kdkmp_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    localStorage.setItem('kdkmp_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Section Observer for navbar active state
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const handleScroll = () => {
      let current = 'beranda';
      const scrollY = window.scrollY;

      sections.forEach((section) => {
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionTop = (section as HTMLElement).offsetTop - 120;
        const sectionId = section.getAttribute('id') || '';

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          current = sectionId;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToProfil = () => {
    const el = document.getElementById('profil');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans selection:bg-red-600 selection:text-white transition-colors duration-200">
      
      {/* Top News Ticker Announcement */}
      <AnnouncementBar onOpenRegister={() => setRegisterModalOpen(true)} />

      {/* Sticky Main Navbar */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenRegister={() => setRegisterModalOpen(true)}
        activeSection={activeSection}
      />

      <main>
        {/* Hero Section */}
        <HeroSection
          onOpenRegister={() => setRegisterModalOpen(true)}
          onScrollToProfil={handleScrollToProfil}
        />

        {/* Section Profil Koperasi */}
        <ProfilSection />

        {/* Section Visi & Misi */}
        <VisiMisiSection />

        {/* Section Simpan Pinjam & Calculator */}
        <SimpanPinjamSection
          onOpenRegister={() => setRegisterModalOpen(true)}
        />

        {/* Section Potensi Desa */}
        <PotensiDesaSection />

        {/* Section Galeri */}
        <GaleriSection />

        {/* Section CTA */}
        <CTASection onOpenRegister={() => setRegisterModalOpen(true)} />

        {/* Section Kontak & Google Maps */}
        <KontakSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Buttons (WhatsApp & Back To Top) */}
      <FloatingControls />

      {/* Member Registration Modal */}
      <RegistrationModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
      />

    </div>
  );
}
