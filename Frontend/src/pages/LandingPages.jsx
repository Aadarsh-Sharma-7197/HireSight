import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import Footer from '../components/landing/Footer';

/* SVG noise texture overlay for premium surface feel */
function NoiseOverlay() {
  return (
    <svg
      className="pointer-events-none fixed inset-0 w-full h-full z-[var(--z-noise)]"
      style={{ opacity: 0.035 }}
      aria-hidden="true"
    >
      <filter id="noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      <NoiseOverlay />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
