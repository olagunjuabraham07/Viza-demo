import React from 'react';
import { motion } from 'motion/react';
import { Building2, Layout, ShieldCheck, Users, TrendingUp, CalendarCheck } from 'lucide-react';

const features = [
  { title: 'Financial Management', description: 'Accurate budgeting, assessment collection, and transparent financial reporting.', icon: TrendingUp },
  { title: 'Maintenance Oversight', description: 'Coordination of routine and emergency repairs with trusted vendors.', icon: ShieldCheck },
  { title: 'Board Support', description: 'Assisting board members with meetings, compliance, and governance.', icon: Layout },
  { title: 'Community Relations', description: 'Fostering a positive environment through clear communication with residents.', icon: Users },
  { title: 'Vendor Management', description: 'Sourcing and supervising high-quality service providers for your community.', icon: Building2 },
  { title: 'Project Management', description: 'Overseeing capital improvement projects from start to finish.', icon: CalendarCheck },
];

export default function HOAManagement() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">HOA Management</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            Professional community management for homeowners associations in New Jersey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-navy-100 group hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold-50 flex items-center justify-center mb-8 group-hover:bg-gold-500 group-hover:text-navy-900 transition-all">
                <feature.icon className="w-8 h-8 text-gold-600 group-hover:text-navy-900" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-navy-600 leading-relaxed text-lg">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="bg-navy-900 p-12 rounded-3xl text-center text-white border border-white/10 shadow-2xl shadow-navy-900/20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Want to learn more?</h2>
          <p className="text-navy-200 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Book a 15 - 30 minute call with us to discuss your HOA management needs.
          </p>
          <a
            href="https://calendly.com/thomas-vizapropertymanagement/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-navy-900 px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold-500/20"
          >
            <span>Schedule Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
