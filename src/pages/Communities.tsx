import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Building2, Home } from 'lucide-react';

const communities = [
  { name: 'Hoboken', description: 'The heart of our operations, featuring a mix of historic brownstones and modern luxury buildings.', icon: Building2 },
  { name: 'Jersey City', description: 'Rapidly growing urban center with diverse residential options and vibrant communities.', icon: MapPin },
  { name: 'North Bergen', description: 'Quiet residential neighborhoods with easy access to the city.', icon: Home },
];

export default function Communities() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">Our Communities</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            We proudly manage properties across the most desirable neighborhoods in New Jersey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {communities.map((community, index) => (
            <motion.div
              key={community.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-navy-100 group hover:shadow-xl transition-all text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-navy-900 flex items-center justify-center mb-10 mx-auto group-hover:bg-gold-500 group-hover:text-navy-900 transition-all">
                <community.icon className="w-10 h-10 text-gold-500 group-hover:text-navy-900" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6 group-hover:text-gold-600 transition-colors">
                {community.name}
              </h3>
              <p className="text-navy-600 leading-relaxed text-lg">
                {community.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
