import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Dna,
  BarChart3,
  Activity,
  Zap,
  Award,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Code2,
} from 'lucide-react';

const isoTiles = [
  { icon: Dna, color: 'text-rose-500', bg: 'bg-rose-50', delay: 0 },
  { icon: BarChart3, color: 'text-amber-500', bg: 'bg-amber-50', delay: 0.08 },
  { icon: Activity, color: 'text-pink-600', bg: 'bg-pink-50', featured: true, delay: 0.16 },
  { icon: Zap, color: 'text-brand', bg: 'bg-brand-subtle', delay: 0.24 },
  { icon: Award, color: 'text-yellow-500', bg: 'bg-yellow-50', delay: 0.32 },
];

export default function Hero() {
  return (
    <>
      {/* Section 1: Centered Hero + Isometric Floating Tiles */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#fafafa]">
        <div className="section-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h1
              className="font-heading font-bold text-[#0a0a0c] leading-[1.08] tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.1rem)' }}
            >
              Your skills. Your <br className="hidden sm:block" />
              DNA.{' '}
              <span className="inline-block bg-[#fde047] text-[#0a0a0c] px-3 py-0.5 rounded-lg">
                Your Offer.
              </span>
            </h1>

            <p className="text-text-muted text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Take full control with the AI campus placement platform where you discover your career path, verify skills, and match with top companies.
            </p>

            <div className="pt-2 flex items-center justify-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand hover:bg-brand-hover text-white text-sm font-semibold shadow-lg shadow-brand/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Platform
              </Link>
            </div>
          </motion.div>

          {/* 5 Isometric Floating Squircle Tiles */}
          <div className="mt-16 lg:mt-20 grid grid-cols-3 sm:grid-cols-5 gap-5 sm:gap-7 max-w-4xl mx-auto items-center justify-items-center">
            {isoTiles.map((tile, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: [0, idx % 2 === 0 ? -8 : 8, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.2 + tile.delay },
                  y: { duration: 4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut', delay: tile.delay },
                }}
                whileHover={{ scale: 1.08, y: -10 }}
                className={`${idx >= 3 ? 'hidden sm:flex' : 'flex'} items-center justify-center`}
              >
                <div
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl flex items-center justify-center shadow-[0_18px_35px_-12px_rgba(15,23,42,0.14)] border transition-all duration-300 ${
                    tile.featured
                      ? 'bg-pink-500 border-pink-400 shadow-pink-500/25'
                      : 'bg-white border-border/80'
                  }`}
                  style={{
                    transform: 'perspective(700px) rotateX(28deg) rotateZ(-14deg)',
                  }}
                >
                  <tile.icon
                    className={`w-9 h-9 sm:w-10 sm:h-10 ${tile.featured ? 'text-white' : tile.color}`}
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Split Intelligence Platform + Concentric Orbit Rings */}
      <section className="py-20 lg:py-28 bg-white overflow-hidden">
        <div className="section-container">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Heading with inline UI card + Yellow Highlight */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <h2
                className="font-heading font-bold text-[#0a0a0c] leading-[1.12] tracking-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
              >
                HireSight career <br />
                <span className="inline-flex items-center gap-2.5 align-middle mr-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg bg-surface-muted border border-border shadow-xs">
                    <TrendingUp className="w-5 h-5 text-brand" aria-hidden="true" />
                  </span>
                </span>
                <span className="inline-block bg-[#fde047] text-[#0a0a0c] px-3 py-0.5 rounded-lg">
                  intelligence
                </span>{' '}
                <br />
                platform
              </h2>

              <p className="text-text-muted text-base max-w-md leading-relaxed">
                Map cognitive strengths, verify real engineering skills, and deliver recruiter-ready student dossiers without chaotic spreadsheets.
              </p>
            </motion.div>

            {/* Right Concentric Orbiting Rings */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 flex items-center justify-center"
            >
              <div className="relative w-[310px] h-[310px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
                {/* Concentric rings */}
                <div className="absolute inset-0 rounded-full border border-border/60" />
                <div className="absolute inset-8 rounded-full border border-border/70" />
                <div className="absolute inset-16 rounded-full border border-border/80" />
                <div className="absolute inset-24 rounded-full bg-surface-muted/40 border border-border" />

                {/* Center card */}
                <div className="relative z-10 w-20 h-20 rounded-2xl bg-white border border-border shadow-lg flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-rose-500" aria-hidden="true" />
                </div>

                {/* Slowly orbiting ring of 3 floating badges */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 rounded-full pointer-events-none"
                >
                  {/* Badge 1 (top-right) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute -top-3 right-10 w-12 h-12 rounded-full bg-pink-500 text-white shadow-lg flex items-center justify-center"
                  >
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </motion.div>

                  {/* Badge 2 (bottom-left) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute bottom-6 left-2 w-12 h-12 rounded-full bg-[#fde047] text-[#0a0a0c] shadow-lg flex items-center justify-center"
                  >
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </motion.div>

                  {/* Badge 3 (bottom-right) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute bottom-10 right-2 w-11 h-11 rounded-full bg-white border border-border text-brand shadow-lg flex items-center justify-center"
                  >
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
