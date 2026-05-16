import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Programs from './sections/Programs'; 
import Pricing from './sections/Pricing';
import Trainers from './sections/Trainers';
import OurTeam from './sections/OurTeam';
import Testimonials from './sections/Testimonials';
import CTA from './sections/CTA';
import Footer from './sections/Footer';
import WhatsAppButton from './components/WhatsAppButton';


export default function App() {
  return (
    <main className="min-h-screen bg-background text-text-primary antialiased selection:bg-brand-neon selection:text-background relative">
      <Navbar />
      <Hero />
      <Programs /> 
      <Pricing />
      <Trainers />
      <OurTeam />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}