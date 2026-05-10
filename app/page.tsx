import Navigation from '@/components/Navigation';
import SideNav from '@/components/SideNav';
import HeroSection from '@/components/HeroSection';
import TechStackSection from '@/components/TechStackSection';
import ProjectsSection from '@/components/ProjectsSection';
import ArchivesSection from '@/components/ArchivesSection';
import UplinkSection from '@/components/UplinkSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden selection:bg-[#00fbfb]/30 selection:text-white">
      {/* Enhanced Starfield Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-50 mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-30 animate-[pulse_4s_ease-in-out_infinite] scale-[1.5]"></div>
      </div>

      <Navigation />
      {/* <SideNav /> */}

      <main className="w-full relative z-10 pt-16">
        <HeroSection />
        <ArchivesSection />
        <TechStackSection />
        <ProjectsSection />
        <UplinkSection />
      </main>

      <Footer />
    </div>
  );
}
