import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import Testimonials from '../components/landing/Testimonials';
import EmpowerSection from '../components/landing/EmpowerSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-white">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-brand origin-left z-[120]"
        aria-hidden="true"
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <EmpowerSection />
      </main>
      <Footer />
    </div>
  );
}
