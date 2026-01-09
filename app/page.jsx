import Hero from '@/components/sections/Hero';
import AboutSection from '@/components/sections/AboutSection';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';

export default function Home() {
  return (
    <>
    <div className="bg-black text-white">
      <Hero />
      <AboutSection />
      <Projects />
      <Skills />
      
    </div>
    
    
    
    
    </>
  );
}