import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, Video, PhoneOff, Monitor, MoreHorizontal } from 'lucide-react';
import Button from '../ui/Button';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// Avatar images for the headline
const avatars = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20 bg-white">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Hero Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto"
          >
            {/* Headline with avatars */}
            <motion.h1
              variants={fadeUp}
              className="font-[family-name:var(--font-display)] font-bold text-gray-900 leading-[1.1] mb-5"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em' }}
            >
              <span className="text-[#0d9373]">Coonect</span>
              <span className="inline-flex items-center mx-2">
                <span className="flex -space-x-2">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </span>
              </span>
              <span>Collaborate</span>
              <br />
              <span>Anytime & Anywhere</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-sm text-gray-500 max-w-lg mx-auto mb-6 leading-relaxed"
            >
              Revolutionize your video calls and project management using powerful tools designed to enhance collaboration and enrich your interactions every time.
            </motion.p>

            {/* Email Input + Button */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-10">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 h-11 px-5 rounded-full border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0d9373]/20 focus:border-[#0d9373]"
              />
              <Link to="/register" className="w-full sm:w-auto">
                <Button size="md" className="w-full sm:w-auto bg-[#0d9373] hover:bg-[#0a7d62] rounded-full px-6 h-11">
                  Get Started
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Video Call UI Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl mx-auto"
          >
            <div className="relative bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              {/* Main Video Area */}
              <div className="relative aspect-[16/9] bg-gradient-to-br from-gray-100 to-gray-200">
                {/* Main participant */}
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=face"
                  alt="Main participant"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating side panel - left */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-20 h-28 rounded-xl overflow-hidden shadow-lg border-2 border-white transform -rotate-6">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=280&fit=crop&crop=face"
                    alt="Participant"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right side participants stack */}
                <div className="absolute right-3 top-3 flex flex-col gap-2">
                  <div className="w-16 h-20 rounded-lg overflow-hidden shadow-lg border-2 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=240&fit=crop&crop=face"
                      alt="Participant"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-16 h-20 rounded-lg overflow-hidden shadow-lg border-2 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=240&fit=crop&crop=face"
                      alt="Participant"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-16 h-20 rounded-lg overflow-hidden shadow-lg border-2 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=240&fit=crop&crop=face"
                      alt="Participant"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Floating chat message */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute right-3 bottom-20 bg-white/95 backdrop-blur-sm rounded-xl rounded-tr-sm p-2.5 shadow-lg max-w-[160px]"
                >
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    Hey, great work on the project! 🎉
                  </p>
                </motion.div>

                {/* Bottom control bar */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors">
                    <Mic className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors">
                    <Video className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors">
                    <Monitor className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center shadow-md hover:bg-red-600 transition-colors">
                    <PhoneOff className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
