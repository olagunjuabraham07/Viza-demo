import React from 'react';
import { motion } from 'motion/react';
import { Home, ExternalLink } from 'lucide-react';

export default function Availability() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">Available Apartments</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            Find your next home in Hoboken or Jersey City.
          </p>
        </motion.div>

        <div className="bg-white p-12 rounded-3xl border border-navy-100 shadow-xl max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-gold-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Home className="w-10 h-10 text-navy-900" />
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-6">Looking to move?</h2>
          <p className="text-navy-600 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Click the button below to view our currently available apartments and schedule a tour.
          </p>
          <a
            href="https://viza.managebuilding.com/Resident/public/rentals"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-navy-900 hover:bg-navy-800 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-navy-900/20"
          >
            <span>View Available Apartments</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
