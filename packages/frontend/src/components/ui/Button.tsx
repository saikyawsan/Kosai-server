'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export default function Button({ children, variant = 'primary', ...props }: ButtonProps) {
  const baseClasses = 'px-6 py-2 font-bold rounded-full transition-all duration-300';
  const variantClasses = variant === 'primary'
    ? 'bg-accent text-primary hover:bg-yellow-300'
    : 'bg-secondary text-neutral hover:bg-purple-500';

  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 215, 0, 0.7)' }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variantClasses}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
