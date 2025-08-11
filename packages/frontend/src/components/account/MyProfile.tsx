import { motion } from 'framer-motion';

// Mock user data
const user = {
  username: 'CosmicTraveler',
  email: 'traveler@galaxy.net',
  subscription: 'Premium',
};

export default function MyProfile() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-3xl font-bold text-accent mb-6">My Profile</h2>
      <div className="bg-gradient-to-br from-primary to-secondary/50 p-6 rounded-lg shadow-lg">
        <div className="space-y-4 text-lg">
          <div>
            <span className="font-bold text-neutral/80">Username:</span>
            <span className="ml-2 text-neutral">{user.username}</span>
          </div>
          <div>
            <span className="font-bold text-neutral/80">Email:</span>
            <span className="ml-2 text-neutral">{user.email}</span>
          </div>
          <div>
            <span className="font-bold text-neutral/80">Subscription:</span>
            <span className="ml-2 text-accent font-bold">{user.subscription}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
