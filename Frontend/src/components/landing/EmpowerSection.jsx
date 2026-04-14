import { motion } from 'framer-motion';
import { GraduationCap, Building2, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const roles = [
  {
    icon: GraduationCap,
    title: 'For Students',
    description: 'Get your Career DNA mapped, verify skills through real challenges, practice with AI interviews, and build a verified profile.',
    features: ['Career DNA analysis', 'Skill verification badges', 'AI mock interviews', 'Diagnostic reports'],
    cta: 'Start Your Journey',
    link: '/register',
    accent: 'bg-brand text-white',
    featureColor: 'bg-white/10 text-white',
  },
  {
    icon: Building2,
    title: 'For Colleges',
    description: 'Get a complete batch dashboard, track student readiness, generate pitch reports for companies, and identify curriculum gaps.',
    features: ['Batch analytics', 'Company pitch reports', 'Gap analysis', 'Placement tracking'],
    cta: 'Learn More',
    link: '/features',
    accent: 'bg-surface border border-border',
    featureColor: 'bg-brand-subtle text-brand',
  },
  {
    icon: BarChart3,
    title: 'For Companies',
    description: 'Access pre-verified student profiles, submit structured feedback, and find talent that matches your exact requirements.',
    features: ['Verified profiles', 'Structured feedback', 'Talent matching', 'Skills data'],
    cta: 'Learn More',
    link: '/features',
    accent: 'bg-surface border border-border',
    featureColor: 'bg-success-light text-success',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function EmpowerSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
            Built for Everyone
          </span>
          <h2
            className="font-heading font-bold text-text mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
          >
            One Platform, Three Perspectives
          </h2>
          <p className="text-text-muted max-w-xl mx-auto leading-relaxed">
            Whether you are a student, placement officer, or recruiter — HireSight gives you the tools to succeed.
          </p>
        </motion.div>

        {/* Role cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`rounded-xl p-6 ${role.accent} shadow-sm`}
            >
              <div className={`w-10 h-10 rounded-lg ${role.featureColor} flex items-center justify-center mb-4`}>
                <role.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className={`text-lg font-semibold font-heading mb-2 ${i === 0 ? 'text-white' : 'text-text'}`}>
                {role.title}
              </h3>
              <p className={`text-sm leading-relaxed mb-5 ${i === 0 ? 'text-white/80' : 'text-text-muted'}`}>
                {role.description}
              </p>
              <ul className="space-y-2 mb-6">
                {role.features.map((f, fi) => (
                  <li key={fi} className={`text-sm flex items-center gap-2 ${i === 0 ? 'text-white/90' : 'text-text-secondary'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === 0 ? 'bg-white/60' : 'bg-brand'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to={role.link}>
                <Button
                  variant={i === 0 ? 'secondary' : 'outline'}
                  size="sm"
                  iconRight={ArrowRight}
                  className={i === 0 ? 'bg-white text-brand hover:bg-white/90 border-none' : ''}
                >
                  {role.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
