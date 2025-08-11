'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import StarryBackground from '@/components/ui/StarryBackground';

// This would typically come from an API call
const latestPosts = [
  { id: 1, title: 'The Influence of Jupiter', slug: 'influence-of-jupiter' },
  { id: 2, title: 'Understanding Your Birth Chart', slug: 'birth-chart-basics' },
  { id: 3, title: '2024 Horoscope Predictions', slug: '2024-horoscope' },
];

export default function Home() {
  const t = useTranslations('HomePage');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="relative">
      <StarryBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="text-center z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-accent drop-shadow-lg"
            variants={itemVariants}
          >
            {t('title')}
          </motion.h1>

          <motion.div variants={itemVariants} className="mt-8">
            <Button>{t('getHoroscopeButton')}</Button>
          </motion.div>

          {/* Placeholder for animated zodiac wheel */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-accent/20 rounded-full -z-10"
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-20 z-10 relative bg-primary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-accent">Latest Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <motion.div
                key={post.id}
                className="bg-secondary/50 p-6 rounded-lg border border-accent/30 shadow-xl hover:shadow-accent/20 transition-shadow"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-neutral mb-2">{post.title}</h3>
                <a href={`/blog/${post.slug}`} className="text-accent hover:underline">Read More &rarr;</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
