'use client';

import { useTranslations } from 'next-intl';
import Link from 'next-intl/link';
import { motion } from 'framer-motion';

export default function Header() {
  const t = useTranslations('Header');

  // Placeholder for user auth status
  const isLoggedIn = false;

  return (
    <header className="sticky top-0 z-50 w-full bg-primary/80 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between p-4 text-neutral">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Link href="/" className="text-2xl font-bold text-accent">
            {/* Placeholder for Logo */}
            LOGO
          </Link>
        </motion.div>
        <ul className="hidden md:flex items-center space-x-6">
          <li><Link href="/" className="hover:text-accent transition-colors">{t('home')}</Link></li>
          <li><Link href="/predict" className="hover:text-accent transition-colors">{t('predict')}</Link></li>
          <li><Link href="/premium" className="hover:text-accent transition-colors">{t('premium')}</Link></li>
          <li><Link href="/account" className="hover:text-accent transition-colors">{t('account')}</Link></li>
        </ul>
        <div>
          {isLoggedIn ? (
            <button className="bg-secondary hover:bg-accent hover:text-primary text-white font-bold py-2 px-4 rounded transition-colors">
              {t('logout')}
            </button>
          ) : (
            <button className="bg-accent hover:bg-secondary text-primary font-bold py-2 px-4 rounded transition-colors">
              {t('login')}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
