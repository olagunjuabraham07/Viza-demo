import React from 'react';
import { motion } from 'motion/react';
import { Building2, Home, Users, ShieldCheck, TrendingUp, CalendarCheck } from 'lucide-react';

const services = [
  {
    title: 'Rental Management',
    description: 'Full-service rental management including tenant screening, rent collection, and 24/7 maintenance support.',
    icon: Home,
    link: '/rental-management',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'HOA Management',
    description: 'Professional community management for homeowners associations, focusing on financial transparency and property value.',
    icon: Building2,
    link: '/hoa-management',
    color: 'bg-gold-50 text-gold-600',
  },
  {
    title: 'Tenant Relations',
    description: 'Building strong relationships with residents through clear communication and efficient service delivery.',
    icon: Users,
    link: '/residents',
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Property Upkeep',
    description: 'Regular inspections and proactive maintenance to ensure your property remains in top condition.',
    icon: ShieldCheck,
    link: '/rental-management',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'Financial Reporting',
    description: 'Detailed monthly reports and financial oversight to keep owners informed and profitable.',
    icon: TrendingUp,
    link: '/landlords',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Leasing Services',
    description: 'Strategic marketing and expert leasing to minimize vacancies and maximize your ROI.',
    icon: CalendarCheck,
    link: '/availability',
    color: 'bg-red-50 text-red-600',
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-navy-900 mb-4"
          >
            Our Core Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-navy-600 max-w-2xl mx-auto"
          >
            We provide a full spectrum of property management solutions designed to simplify ownership and enhance community living.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-navy-100 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${service.color}`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-navy-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href={service.link}
                className="inline-flex items-center text-sm font-bold text-navy-900 hover:text-gold-600 transition-colors"
              >
                Learn More
                <motion.span
                  className="ml-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
