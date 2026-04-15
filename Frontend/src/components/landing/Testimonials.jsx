import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Computer Science, ITS',
    content: 'HireSight helped me understand my Career DNA and land a role that perfectly matches my skills. The verification system gave companies real confidence in my abilities.',
    highlighted: true,
  },
  {
    name: 'Rahul Kumar',
    role: 'Software Engineer, Placed via HireSight',
    content: 'The AI mock interviews were incredibly realistic. The feedback reports helped me improve my communication and technical depth before real interviews.',
    highlighted: false,
  },
  {
    name: 'Dr. Meena Singh',
    role: 'TPO, Engineering College',
    content: 'HireSight transformed our placement process. We now have verified student data that companies trust, and our placement rate increased by 40%.',
    highlighted: false,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
              Testimonials
            </span>
            <h2 className="font-heading font-bold text-text text-3xl lg:text-4xl leading-tight mb-4">
              Trusted by Students &<br />Placement Cells
            </h2>
            <p className="text-sm text-text-muted max-w-sm mb-6 leading-relaxed">
              Hear from students who found their path and colleges that transformed their placement outcomes with HireSight.
            </p>
          </motion.div>

          {/* Testimonial cards */}
          <div className="grid gap-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`rounded-xl p-5 border ${
                  t.highlighted
                    ? 'bg-brand text-white border-brand'
                    : 'bg-surface border-border'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-3">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${t.highlighted ? 'text-white fill-white' : 'text-warning fill-warning'}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className={`text-sm leading-relaxed mb-4 ${t.highlighted ? 'text-white/90' : 'text-text-secondary'}`}>
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold ${
                    t.highlighted ? 'bg-white/20 text-white' : 'bg-brand-subtle text-brand'
                  }`}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${t.highlighted ? 'text-white' : 'text-text'}`}>
                      {t.name}
                    </p>
                    <p className={`text-xs ${t.highlighted ? 'text-white/70' : 'text-text-muted'}`}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
