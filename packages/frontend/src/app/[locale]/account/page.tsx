'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import StarryBackground from '@/components/ui/StarryBackground';
import MyProfile from '@/components/account/MyProfile';
import MyBirthDetails from '@/components/account/MyBirthDetails';
import HoroscopeHistory from '@/components/account/HoroscopeHistory';


const tabs = [
  { name: 'My Profile', component: MyProfile },
  { name: 'My Birth Details', component: MyBirthDetails },
  { name: 'Horoscope History', component: HoroscopeHistory },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState(tabs[0].name);

  const ActiveComponent = tabs.find(tab => tab.name === activeTab)?.component || MyProfile;

  return (
    <div className="relative min-h-screen py-20 px-4">
      <StarryBackground />
      <div className="container mx-auto z-10 relative">
        <h1 className="text-4xl font-bold text-center mb-12 text-accent">My Account</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Cosmic Sidebar */}
          <aside className="w-full md:w-1/4">
            <nav className="bg-primary/50 p-4 rounded-lg border border-secondary/50">
              <ul>
                {tabs.map(tab => (
                  <li key={tab.name}>
                    <button
                      onClick={() => setActiveTab(tab.name)}
                      className={`w-full text-left p-3 rounded-lg transition-colors relative ${
                        activeTab === tab.name ? 'text-accent' : 'text-neutral hover:bg-secondary/30'
                      }`}
                    >
                      {activeTab === tab.name && (
                        <motion.div
                          layoutId="activeTabIndicator"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-r-full"
                        />
                      )}
                      <span className="ml-4">{tab.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Tab Content */}
          <main className="w-full md:w-3/4 bg-primary/50 p-8 rounded-lg border border-secondary/50">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ActiveComponent />
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}
