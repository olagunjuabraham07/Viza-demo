import React from 'react';
import { motion } from 'motion/react';
import { Layout, ShieldCheck, ArrowRight, Building } from 'lucide-react';

const portals = [
  {
    title: 'Buildium Portal',
    description: 'Access your financial reports, property documents, and real-time updates through our secure Buildium portal.',
    icon: Layout,
    link: 'https://viza.managebuilding.com/manager/',
  },
  {
    title: 'Property Meld Portal',
    description: 'Monitor maintenance requests and property upkeep through the Property Meld Owner Hub.',
    icon: ShieldCheck,
    link: 'https://propertymeld.com/owner-hub/',
  },
];

export default function Landlords() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">For Landlords (Property Owners)</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            Manage your properties with ease through our integrated owner portals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {portals.map((portal, index) => (
            <motion.div
              key={portal.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-navy-100 group hover:shadow-xl transition-all text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-navy-900 flex items-center justify-center mb-10 mx-auto group-hover:bg-gold-500 group-hover:text-navy-900 transition-all">
                <portal.icon className="w-10 h-10 text-gold-500 group-hover:text-navy-900" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6 group-hover:text-gold-600 transition-colors">
                {portal.title}
              </h3>
              <p className="text-navy-600 leading-relaxed mb-10 text-lg">
                {portal.description}
              </p>
              <a
                href={portal.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-navy-900 hover:bg-navy-800 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-navy-900/20 group-hover:bg-gold-500 group-hover:text-navy-900"
              >
                <span>Access Portal</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-gold-500 p-12 rounded-3xl text-center text-navy-900 border border-gold-600 shadow-2xl shadow-gold-500/20 max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Building className="w-8 h-8 text-gold-500" />
          </div>
          <h2 className="text-3xl font-bold mb-6">New Property Owner?</h2>
          <p className="text-navy-800 mb-10 max-w-xl mx-auto text-lg leading-relaxed font-medium">
            Learn more about our comprehensive management services and how we can help you maximize your property's potential.
          </p>
          <a
            href="/rental-management"
            className="inline-flex items-center space-x-2 bg-navy-900 hover:bg-navy-800 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-navy-900/20"
          >
            <span>View Services</span>
          </a>
        </div>
      </div>
    </div>
  );
}
