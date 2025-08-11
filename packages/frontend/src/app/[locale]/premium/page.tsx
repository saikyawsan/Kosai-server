'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import StarryBackground from '@/components/ui/StarryBackground';

const plans = [
  {
    name: 'Free',
    price: '$0',
    features: ['3 Daily Predictions', 'Limited History', 'General Readings'],
  },
  {
    name: 'Premium',
    price: '$9.99 / month',
    features: ['Unlimited Predictions', 'Full History', 'All Reading Types', 'Exclusive Content'],
    isFeatured: true,
  },
];

export default function PremiumPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen py-20 px-4">
      <StarryBackground />
      <div className="container mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-accent">
            Unlock the Cosmos
          </h1>
          <p className="text-lg text-center mb-12 text-neutral max-w-2xl mx-auto">
            Choose a plan to continue your journey through the stars and uncover your destiny.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`p-8 rounded-lg border ${plan.isFeatured ? 'border-accent shadow-accent/30' : 'border-secondary/50'} bg-primary/50 shadow-2xl flex flex-col`}
                whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.2)' }}
              >
                <h2 className="text-3xl font-bold text-accent mb-4">{plan.name}</h2>
                <p className="text-4xl font-bold mb-6">{plan.price}</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <span className="text-accent mr-3">&#10003;</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button onClick={() => setIsModalOpen(true)}>
                  {plan.name === 'Free' ? 'Current Plan' : 'Subscribe'}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-2xl font-bold text-accent mb-4">Manual Payment</h2>
        <p className="mb-4">
          To complete your subscription, please make a payment to the following number and enter the transaction ID below.
        </p>
        {/* Placeholder for payment form */}
        <div className="space-y-4">
          <p><span className="font-bold">Phone:</span> +95 9 123 456 789</p>
          <p><span className="font-bold">Amount:</span> 9.99 USD</p>
          <input type="text" placeholder="Enter Transaction ID" className="w-full bg-primary/80 border border-secondary rounded p-2" />
          <Button>Confirm Payment</Button>
        </div>
      </Modal>
    </div>
  );
}
