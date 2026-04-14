import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Jessica H.',
    role: 'Product Designer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    content: 'Coonect has been a lifesaver! Great video quality and fun backgrounds make it feel like home.',
    highlighted: true,
  },
  {
    name: 'David K.',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    content: 'Coonect helps me stay in touch with friends easily. Group calls are a game-changer!',
    highlighted: false,
  },
  {
    name: 'Maya R.',
    role: 'Marketing Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    content: 'Coonect is perfect for my meetings and team working. It\'s a breeze, we love it!',
    highlighted: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="font-[family-name:var(--font-display)] font-bold text-gray-900 text-3xl lg:text-4xl leading-tight mb-4">
              Increase efficiency &<br />drive growth
            </h2>
            <p className="text-sm text-gray-500 max-w-sm mb-6">
              Centralize all customer feedback, and instantly categorize and reveals the underlying drivers of negative customer experience across user.
            </p>
            <button className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-[#0d9373] transition-colors">
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Right side - Testimonial Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`rounded-2xl p-5 ${
                  t.highlighted
                    ? 'bg-[#0d9373] text-white'
                    : 'bg-gray-50 text-gray-900'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className={`text-sm font-semibold ${t.highlighted ? 'text-white' : 'text-gray-900'}`}>
                      {t.name}
                    </p>
                    <p className={`text-xs ${t.highlighted ? 'text-white/70' : 'text-gray-500'}`}>
                      {t.role}
                    </p>
                  </div>
                </div>
                <p className={`text-sm leading-relaxed ${t.highlighted ? 'text-white/90' : 'text-gray-600'}`}>
                  "{t.content}"
                </p>
                {t.highlighted && (
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-xs text-white/70">Thanks, Jessica!</p>
                    <p className="text-xs text-white/50 mt-1">We're glad you're connecting.</p>
                  </div>
                )}
                {!t.highlighted && i === 1 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-400">I love it!</p>
                    <p className="text-xs text-gray-400 mt-1">We appreciate your feedback!</p>
                  </div>
                )}
                {!t.highlighted && i === 2 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-400">Thanks, Maya! So glad you</p>
                    <p className="text-xs text-gray-400 mt-1">Share any ti...</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
