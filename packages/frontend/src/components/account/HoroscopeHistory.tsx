import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

// Mock data
const history = [
  { id: 1, type: 'General Reading', date: '2024-08-10' },
  { id: 2, type: 'Career Reading', date: '2024-08-09' },
  { id: 3, type: 'Love Reading', date: '2024-08-08' },
  { id: 4, type: 'General Reading', date: '2024-08-07' },
];

// Placeholder for user subscription status
const isPremiumUser = false;
const readingsToShow = isPremiumUser ? history : history.slice(0, 3);

export default function HoroscopeHistory() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-3xl font-bold text-accent mb-6">Horoscope History</h2>
      <div className="space-y-4">
        {readingsToShow.map((reading, index) => (
          <motion.div
            key={reading.id}
            className="p-4 rounded-lg bg-primary/80 border border-secondary/50 flex justify-between items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div>
              <p className="font-bold text-lg">{reading.type}</p>
              <p className="text-neutral/80">Generated on {reading.date}</p>
            </div>
            <Button variant="secondary" size="sm">View</Button>
          </motion.div>
        ))}
      </div>
      {!isPremiumUser && history.length > 3 && (
        <div className="mt-6 text-center p-4 bg-secondary/30 rounded-lg">
          <p>Upgrade to Premium to see your full history.</p>
        </div>
      )}
      {/* Placeholder for Pagination */}
      <div className="mt-8 flex justify-center">
        <div className="flex gap-2">
          <Button variant="secondary" disabled>&laquo; Prev</Button>
          <Button variant="secondary">Next &raquo;</Button>
        </div>
      </div>
    </motion.div>
  );
}
