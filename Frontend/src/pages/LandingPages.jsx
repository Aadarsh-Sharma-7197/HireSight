import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import EmpowerSection from '../components/landing/EmpowerSection';
import Testimonials from '../components/landing/Testimonials';
import ConnectSection from '../components/landing/ConnectSection';
import MobileAppSection from '../components/landing/MobileAppSection';
import FAQSection from '../components/landing/FAQSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Features />
        <HowItWorks />
        <EmpowerSection />
        <Testimonials />
        <ConnectSection />
        <MobileAppSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
