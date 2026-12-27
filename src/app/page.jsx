import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Clients from '@/components/Clients';
import About from '@/components/About';
import Services from '@/components/Services';
import Products from '@/components/Products';
import MachineList from '@/components/MachineList';
import Legality from '@/components/Legality';
import Calculator from '@/components/Calculator';
import Deliveries from '@/components/Deliveries';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingWA from '@/components/FloatingWA';

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-surface-base text-ink-primary">
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <About />
        <Services />
        <Products />
        <MachineList />
        <Legality />
        <Calculator />
        <Deliveries />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
