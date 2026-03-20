import { Header } from '@/app/components/Header';
import { HomeSection } from '@/app/components/HomeSection';
import { HeroSection } from '@/app/components/HeroSection';
import { SkillsSection } from '@/app/components/SkillsSection';
import { ProjectsSection } from '@/app/components/ProjectsSection';
import { ReflectionSection } from '@/app/components/ReflectionSection';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      <main>
        <HomeSection />
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ReflectionSection />
      </main>
      <Footer />
    </div>
  );
}