import { motion } from 'framer-motion';
import { CheckSquare, Mic, Palette, ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function EmpowerSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12"
        >
          <h2 className="font-[family-name:var(--font-display)] font-bold text-gray-900 text-3xl lg:text-4xl leading-tight mb-4">
            Empower Your<br />Conversations with Coonect
          </h2>
          <p className="text-sm text-gray-500 max-w-md mb-4">
            Discover innovative features designed to boost productivity and keep you connected, no matter where you are.
          </p>
          <button className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-[#0d9373] transition-colors">
            Get Started <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Manage Your To-Do List - Large Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="bg-[#0d9373] rounded-3xl p-6 text-white"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-1">Manage Your</h3>
                <h3 className="text-xl font-semibold">To-Do List</h3>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
            </div>
            
            {/* Todo items preview */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                <div className="w-5 h-5 rounded border-2 border-white/40 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-sm" />
                </div>
                <span className="text-sm">Design team meeting</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                <div className="w-5 h-5 rounded border-2 border-white/40" />
                <span className="text-sm">Review project proposal</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                <div className="w-5 h-5 rounded border-2 border-white/40" />
                <span className="text-sm">Client call at 3 PM</span>
              </div>
            </div>
          </motion.div>

          {/* Right column cards */}
          <div className="space-y-6">
            {/* Meeting Takeaway Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-[#0d9373] rounded-3xl p-6 text-white"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Meeting Takeaway</h3>
                  <p className="text-sm text-white/70">Capture key points automatically</p>
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Mic className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Bottom row - Two smaller cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Speech-to-Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="bg-gray-50 rounded-2xl p-5 border border-gray-100"
              >
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Speech-to-Text</h4>
                <p className="text-xs text-gray-500 mb-4">Convert voice to text instantly</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-1 bg-[#0d9373] rounded-full"
                      style={{ height: `${Math.random() * 20 + 10}px` }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Fun with Whiteboard */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-gray-50 rounded-2xl p-5 border border-gray-100"
              >
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Fun with Whiteboard</h4>
                <p className="text-xs text-gray-500 mb-4">Collaborate visually</p>
                <div className="w-full h-12 bg-white rounded-lg border border-gray-200 relative overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 100 40">
                    <path
                      d="M10,30 Q30,10 50,25 T90,20"
                      fill="none"
                      stroke="#0d9373"
                      strokeWidth="2"
                    />
                    <circle cx="20" cy="15" r="3" fill="#0d9373" />
                    <circle cx="40" cy="20" r="3" fill="#0d9373" />
                    <circle cx="60" cy="18" r="3" fill="#0d9373" />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
