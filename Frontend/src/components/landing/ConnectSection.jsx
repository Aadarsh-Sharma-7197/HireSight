import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, Building, TrendingUp } from 'lucide-react';
import Button from '../ui/Button';

const stats = [
  { value: '5,000+', label: 'Students Assessed', icon: GraduationCap },
  { value: '150+', label: 'Companies Connected', icon: Building },
  { value: '40%', label: 'Higher Placement Rate', icon: TrendingUp },
  { value: '50+', label: 'Partner Colleges', icon: Users },
];

export default function ConnectSection() {
  return (
    <section className="py-20 lg:py-28 bg-surface-muted">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-bold text-text text-2xl lg:text-3xl leading-tight mb-4">
            Connecting Students, Colleges &<br />Companies
          </h2>
          <p className="text-text-muted max-w-lg mx-auto leading-relaxed">
            HireSight bridges the gap between talent and opportunity with verified skills, intelligent matching, and data-driven placement insights.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-surface rounded-xl border border-border p-6 text-center shadow-sm hover:shadow-md hover:border-brand/25 transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-subtle text-brand flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold text-text font-heading font-tabular mb-1">{stat.value}</p>
              <p className="text-sm text-text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/register">
            <Button size="lg">Join HireSight Today</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
