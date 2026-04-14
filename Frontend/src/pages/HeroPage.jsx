import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Footer from '../components/landing/Footer';
import Button from '../components/ui/Button';

export default function HeroPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main id="main-content" className="pt-16">
        <Hero />
        
        <section className="py-24 bg-surface max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-text mb-6 font-[family-name:var(--font-display)]">More than just a landing screen</h2>
            <p className="text-lg text-text-light mb-8 max-w-2xl mx-auto">This specific Hero section sets the stage. But our ecosystem is much heavier under the hood.</p>
            <div className="flex justify-center gap-4">
              <Link to="/features">
                <Button variant="outline">Explore Features</Button>
              </Link>
              <Link to="/how-it-works">
                <Button>See How It Works</Button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
