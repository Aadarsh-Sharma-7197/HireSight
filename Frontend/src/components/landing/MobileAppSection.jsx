import { motion } from 'framer-motion';
import { Apple, Play } from 'lucide-react';

export default function MobileAppSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0d9373] rounded-3xl p-8 lg:p-12 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Phone Mockup */}
            <div className="relative flex justify-center lg:justify-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Phone frame */}
                <div className="w-48 h-96 bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-b-xl z-10" />
                    
                    {/* Screen content */}
                    <div className="pt-8 px-3 h-full bg-gray-50">
                      {/* Header */}
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-[#0d9373] rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">C</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">Coonect</span>
                      </div>
                      
                      {/* Video preview */}
                      <div className="space-y-2">
                        <div className="w-full h-20 bg-gray-200 rounded-xl overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=150&fit=crop&crop=face"
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-full h-20 bg-gray-200 rounded-xl overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=150&fit=crop&crop=face"
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-white"
            >
              <h2 className="font-[family-name:var(--font-display)] font-bold text-3xl lg:text-4xl leading-tight mb-4">
                Stay Connected in Style!
              </h2>
              <p className="text-white/80 text-sm mb-8 max-w-md">
                Download Coonect today and experience seamless video calling, smart to-do lists, and collaborative whiteboards—all in one app.
              </p>
              
              {/* App Store Buttons */}
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <Apple className="w-5 h-5" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-500 leading-none">Download on the</p>
                    <p className="text-sm font-semibold leading-tight">App Store</p>
                  </div>
                </button>
                <button className="flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <Play className="w-5 h-5 fill-current" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-500 leading-none">Get it on</p>
                    <p className="text-sm font-semibold leading-tight">Google Play</p>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
