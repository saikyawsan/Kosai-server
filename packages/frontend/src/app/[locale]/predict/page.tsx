'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import InputField from '@/components/ui/InputField';
import Dropdown from '@/components/ui/Dropdown';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StarryBackground from '@/components/ui/StarryBackground';

// Mock API response
const mockApiResponse = {
  freeReading: "Today is a good day for new beginnings. You will feel a surge of creative energy.",
  premiumReading: "Today is a good day for new beginnings. You will feel a surge of creative energy. Your financial prospects are looking bright, but be wary of impulsive spending. A conversation with a loved one could lead to a significant breakthrough.",
  luckyNumbers: [7, 14, 21],
  luckyColors: ['Gold', 'Deep Purple'],
};

export default function PredictPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<typeof mockApiResponse | null>(null);

  // Placeholder for user subscription status
  const isPremiumUser = false;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setPrediction(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));

    setPrediction(mockApiResponse);
    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen py-20 px-4">
      <StarryBackground />
      <div className="container mx-auto max-w-2xl z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-center mb-12 text-accent">Get Your Prediction</h1>

          <form onSubmit={handleSubmit} className="bg-primary/50 p-8 rounded-lg border border-accent/30 space-y-6">
            <InputField label="Profile Name" type="text" placeholder="e.g., My Profile" required />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InputField label="Birth Day" type="number" placeholder="DD" required />
              <InputField label="Birth Month" type="number" placeholder="MM" required />
              <InputField label="Birth Year" type="number" placeholder="YYYY" required />
            </div>
            <Dropdown label="Reading Type" required>
              <option value="general">General Reading</option>
              <option value="career">Career Reading</option>
              <option value="love">Love Reading</option>
            </Dropdown>
            <div className="text-center">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Generating...' : 'Predict My Future'}
              </Button>
            </div>
          </form>
        </motion.div>

        {isLoading && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
            <LoadingSpinner />
            <p className="text-accent text-lg mt-4">Consulting the cosmos...</p>
          </div>
        )}

        {prediction && (
          <motion.div
            className="mt-12 bg-secondary/50 p-8 rounded-lg border border-accent/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-3xl font-bold text-accent mb-4">Your Reading</h2>
            <p className="text-neutral mb-4">
              {isPremiumUser ? prediction.premiumReading : prediction.freeReading}
            </p>
            {!isPremiumUser && (
              <div className="p-4 bg-primary/70 rounded-lg text-center">
                <p className="text-accent">For a more detailed reading, upgrade to Premium!</p>
              </div>
            )}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold text-accent">Lucky Numbers</h3>
                <p>{prediction.luckyNumbers.join(', ')}</p>
              </div>
              <div>
                <h3 className="font-bold text-accent">Lucky Colors</h3>
                <p>{prediction.luckyColors.join(', ')}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
