import { motion } from 'framer-motion';
import { ShieldCheck, BadgeCheck, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
              About Us
            </span>
            <h2 className="font-heading font-bold text-text text-3xl md:text-4xl mb-6 leading-tight">
              Bridging the gap between talent and opportunity.
            </h2>
            <p className="text-text-muted mb-4 leading-relaxed">
              We started HireSight because the traditional college placement system was broken. Students were building great projects but getting rejected by resume parsers. Colleges were managing hundreds of students in chaotic spreadsheets.
            </p>
            <p className="text-text-muted leading-relaxed">
              We built an intelligent ecosystem that verifies skills through action, structures placement data for colleges, and delivers proven candidates to top tech companies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-surface border border-border rounded-xl p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-text font-heading mb-6">Our Values</h3>
              <ul className="space-y-5">
                {[
                  { icon: BadgeCheck, color: 'bg-brand-subtle text-brand', title: 'Merit Over Resumes', desc: 'Skills should be proven by what you can build, not how well you format a PDF.' },
                  { icon: ShieldCheck, color: 'bg-success-light text-success', title: 'Data Transparency', desc: 'Students deserve to know exactly why they were rejected so they can improve.' },
                  { icon: TrendingUp, color: 'bg-warning-light text-warning', title: 'Continuous Evolution', desc: 'We adapt to industry standards just as fast as the tech world moves.' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className={`w-9 h-9 rounded-lg ${item.color} flex items-center justify-center shrink-0`}>
                      <item.icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-text mb-0.5">{item.title}</h4>
                      <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
