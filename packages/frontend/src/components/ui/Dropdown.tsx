'use client';

import { motion } from 'framer-motion';
import { SelectHTMLAttributes, ReactNode } from 'react';

interface DropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  children: ReactNode;
}

export default function Dropdown({ label, children, ...props }: DropdownProps) {
  return (
    <div className="relative">
      <label className="block text-neutral mb-2 text-sm font-bold">{label}</label>
      <motion.select
        className="w-full bg-primary/50 border-2 border-secondary/50 rounded-lg py-2 px-3 text-neutral focus:outline-none focus:border-accent appearance-none"
        whileFocus={{ boxShadow: '0 0 15px rgba(255, 215, 0, 0.5)' }}
        {...props}
      >
        {children}
      </motion.select>
    </div>
  );
}
