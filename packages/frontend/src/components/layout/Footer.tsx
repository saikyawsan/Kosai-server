'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-starry-gradient border-t border-primary/50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between p-8 text-neutral">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p>&copy; {new Date().getFullYear()} Myanmar Astrology. All rights reserved.</p>
        </div>
        <div className="flex space-x-6 mb-4 md:mb-0">
          <Link href="/about" className="hover:text-accent transition-colors">About</Link>
          <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
          <Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          {/* Placeholder for a Myanmar cultural motif, e.g., a Lotus icon */}
          <div className="w-10 h-10 bg-accent rounded-full" />
        </motion.div>
      </div>
    </footer>
  );
}
