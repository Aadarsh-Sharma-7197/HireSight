import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-24 bg-surface relative">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-text mb-6 font-[family-name:var(--font-display)]">
              Bridging the gap between talent and opportunity.
            </h2>
            <p className="text-lg text-text-light mb-6 leading-relaxed">
              We started HireSight because the traditional college placement system was broken. Students were building great projects but getting rejected by resume parsers. Colleges were managing hundreds of students in chaotic spreadsheets. Companies were struggling to find verified talent.
            </p>
            <p className="text-lg text-text-light leading-relaxed">
              We built an intelligent ecosystem that verifies skills through action, structures placement data for colleges, and delivers completely proven candidates to top tech companies.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-accent-subtle blur-3xl rounded-full opacity-50" />
            <div className="relative bg-surface-secondary border border-border rounded-2xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-text mb-4">Our Values</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-accent-subtle text-accent flex items-center justify-center shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-text">Merit Over Resumes</h4>
                    <p className="text-sm text-text-light">Skills should be proven by what you can build, not how well you format a PDF.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-info-subtle text-feat-blue flex items-center justify-center shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-text">Data Transparency</h4>
                    <p className="text-sm text-text-light">Students deserve to know exactly why they were rejected so they can improve.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-warning-subtle text-feat-amber flex items-center justify-center shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-text">Continuous Evolution</h4>
                    <p className="text-sm text-text-light">We adapt to industry standards just as fast as the tech world moves.</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
