import { motion } from 'framer-motion';

const avatars = [
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', position: 'left-0 top-0' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', position: 'right-0 top-8' },
  { src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', position: 'left-1/4 bottom-0' },
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', position: 'right-1/4 bottom-4' },
];

export default function ConnectSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          {/* Floating avatars around text */}
          <div className="relative inline-block">
            {/* Left avatar */}
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              src={avatars[0].src}
              alt=""
              className="absolute -left-16 top-0 w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
            
            <h2 className="font-[family-name:var(--font-display)] font-bold text-gray-900 text-2xl lg:text-3xl leading-tight">
              Because we know how important is<br />
              to <span className="text-[#0d9373]">Coonect</span> with people you care
            </h2>
            
            {/* Right avatar */}
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              src={avatars[1].src}
              alt=""
              className="absolute -right-12 top-0 w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
          </div>

          {/* Bottom avatars */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.img
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              src={avatars[2].src}
              alt=""
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
            <span className="text-sm text-gray-400">Of course! let&apos;s do it</span>
            <motion.img
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              src={avatars[3].src}
              alt=""
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
