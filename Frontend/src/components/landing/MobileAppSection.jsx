import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, BarChart3 } from 'lucide-react';
import Button from '../ui/Button';

export default function MobileAppSection() {
  return (
    <section className="py-20 lg:py-28 bg-surface-muted">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-brand rounded-2xl p-8 lg:p-14 overflow-hidden relative"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5" aria-hidden="true">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white blur-[120px] rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center relative z-10">
            {/* Content */}
            <div className="text-white">
              <h2 className="font-heading font-bold text-3xl lg:text-4xl leading-tight mb-4">
                Ready to Transform Your Placement Journey?
              </h2>
              <p className="text-white/80 leading-relaxed mb-8 max-w-md">
                Join thousands of students who discovered their career path, verified their skills, and landed their dream roles through HireSight.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/register">
                  <Button
                    variant="secondary"
                    size="lg"
                    iconRight={ArrowRight}
                    className="bg-white text-brand hover:bg-white/90 border-none"
                  >
                    Create Free Account
                  </Button>
                </Link>
                <Link to="/features">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                  >
                    Explore Features
                  </Button>
                </Link>
              </div>
            </div>

            {/* Feature highlights */}
            <div className="space-y-4">
              {[
                { icon: ShieldCheck, title: 'Verified Skills', desc: 'Earn badges that companies actually trust.' },
                { icon: Sparkles, title: 'AI-Powered Insights', desc: 'Get personalized career recommendations.' },
                { icon: BarChart3, title: 'Data-Driven Matching', desc: 'Match with companies based on real data.' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                  className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-0.5">{item.title}</p>
                    <p className="text-white/70 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
