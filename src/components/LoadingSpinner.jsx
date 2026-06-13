import { motion } from 'framer-motion';

const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-4">
    <div className="relative w-10 h-10">
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-[#c5a46e]/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-t-2 border-[#c5a46e]"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
      />
    </div>
    <p className="text-sm tracking-widest text-[#6b6880] uppercase">{label}</p>
  </div>
);

export default LoadingSpinner;
