import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import About from '../components/landing/About';
import Footer from '../components/landing/Footer';
import Button from '../components/ui/Button';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main id="main-content" className="pt-24 lg:pt-32 pb-12">
        <section className="text-center py-16 px-6 max-w-4xl mx-auto relative">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold font-[family-name:var(--font-display)] text-text mb-6"
          >
            We are HireSight
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            A team on a mission to completely overhaul how developers enter the tech industry.
          </motion.p>
        </section>

        <About />

        {/* Extended Stats */}
        <section className="py-20 bg-surface-secondary">
          <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-border">
              <div>
                <div className="text-4xl font-display font-bold text-accent mb-2">35k+</div>
                <div className="text-sm font-bold text-text-light uppercase tracking-wider">Students</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-feat-amber mb-2">10M+</div>
                <div className="text-sm font-bold text-text-light uppercase tracking-wider">Lines Verified</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-feat-blue mb-2">120+</div>
                <div className="text-sm font-bold text-text-light uppercase tracking-wider">Colleges</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-feat-purple mb-2">99%</div>
                <div className="text-sm font-bold text-text-light uppercase tracking-wider">Hiring Trust</div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 text-center">
          <h2 className="text-3xl font-bold text-text mb-6 font-[family-name:var(--font-display)]">Join our ecosystem</h2>
          <Link to="/register">
            <Button size="lg" className="bg-primary-600 text-white">Sign up as a Student</Button>
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
