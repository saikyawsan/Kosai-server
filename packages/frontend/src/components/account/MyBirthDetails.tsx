import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

// Mock data
const birthDetails = [
  { id: 1, name: 'Main Profile', date: '15-08-1990', isDefault: true },
  { id: 2, name: 'Friend\'s Profile', date: '21-12-1992', isDefault: false },
];

export default function MyBirthDetails() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-accent">My Birth Details</h2>
        <Button>Add New</Button>
      </div>
      <div className="space-y-4">
        {birthDetails.map(detail => (
          <motion.div
            key={detail.id}
            className="p-4 rounded-lg bg-primary/80 border border-secondary/50 flex justify-between items-center"
            whileHover={{ scale: 1.02 }}
          >
            <div>
              <p className="font-bold text-lg">{detail.name} {detail.isDefault && <span className="text-accent text-sm">(Default)</span>}</p>
              <p className="text-neutral/80">{detail.date}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">Edit</Button>
              {!detail.isDefault && <Button variant="secondary" size="sm">Set Default</Button>}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
