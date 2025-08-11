'use client';

import { motion } from 'framer-motion';
import { InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function InputField({ label, ...props }: InputFieldProps) {
  return (
    <div className="relative">
      <label className="block text-neutral mb-2 text-sm font-bold">{label}</label>
      <motion.input
        className="w-full bg-primary/50 border-2 border-secondary/50 rounded-lg py-2 px-3 text-neutral focus:outline-none focus:border-accent"
        whileFocus={{ boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' }}
        {...props}
      />
    </div>
  );
}
