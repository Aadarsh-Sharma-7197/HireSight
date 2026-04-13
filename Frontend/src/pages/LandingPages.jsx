import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Testimonials from '../components/landing/Testimonials';
import ConnectSection from '../components/landing/ConnectSection';
import EmpowerSection from '../components/landing/EmpowerSection';
import MobileAppSection from '../components/landing/MobileAppSection';
import FAQSection from '../components/landing/FAQSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Testimonials />
        <ConnectSection />
        <EmpowerSection />
        <MobileAppSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
