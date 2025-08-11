'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import StarryBackground from '@/components/ui/StarryBackground';

// Mock pending transactions data
const transactions = [
  { id: 1, userRef: 'cosmic_user_1', amount: 9.99, status: 'pending' },
  { id: 2, userRef: 'galaxy_explorer', amount: 9.99, status: 'pending' },
  { id: 3, userRef: 'star_gazer_99', amount: 9.99, status: 'pending' },
];

// Placeholder for admin check
const isAdmin = true;

export default function AdminDashboardPage() {
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl text-accent">Access Denied.</h1>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex">
      <StarryBackground />

      {/* Admin Sidebar */}
      <aside className="w-64 bg-primary/50 p-4 z-10 hidden md:block">
        <h1 className="text-2xl font-bold text-accent mb-8">Admin Panel</h1>
        <nav>
          <ul>
            <li>
              <a href="#" className="block p-3 rounded-lg bg-secondary/50 text-accent">Payment Management</a>
            </li>
            {/* Add other admin links here */}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 z-10">
        <h1 className="text-4xl font-bold text-accent mb-8">Payment Management</h1>

        <div className="overflow-x-auto bg-primary/50 border border-secondary/50 rounded-lg">
          <table className="min-w-full text-left text-sm text-neutral">
            <thead className="border-b border-secondary/50 font-medium">
              <tr>
                <th scope="col" className="px-6 py-4">User Reference</th>
                <th scope="col" className="px-6 py-4">Amount</th>
                <th scope="col" className="px-6 py-4">Status</th>
                <th scope="col" className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <motion.tr
                  key={tx.id}
                  className="border-b border-secondary/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <td className="whitespace-nowrap px-6 py-4">{tx.userRef}</td>
                  <td className="whitespace-nowrap px-6 py-4">${tx.amount}</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="bg-yellow-500/20 text-yellow-300 py-1 px-3 rounded-full">
                      {tx.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex gap-2">
                      <Button size="sm">Confirm</Button>
                      <Button variant="secondary" size="sm">Reject</Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
