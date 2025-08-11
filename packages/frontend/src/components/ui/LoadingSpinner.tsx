import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-24 h-24 border-4 border-t-4 border-accent border-t-transparent rounded-full"
      >
        <motion.div
          animate={{ rotate: -720 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="w-4 h-4 bg-secondary rounded-full absolute top-1/2 left-0"
        />
        <motion.div
          animate={{ rotate: 360, x: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-2 h-2 bg-neutral rounded-full absolute top-2 right-2"
        />
      </motion.div>
    </div>
  );
}
