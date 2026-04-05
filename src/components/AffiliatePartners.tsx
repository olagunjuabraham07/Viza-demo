import React from 'react';
import { motion } from 'motion/react';

const partners = [
  { 
    name: 'R&R Legal Advisors LLC', 
    logo: 'https://images.squarespace-cdn.com/content/v1/5f80875b8f6e6b7b8f6e6b7b/1602267131234-8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z/RR+Legal+Advisors+Logo.png',
    fallback: 'R&R Legal Advisors'
  },
  { 
    name: 'Prawdzik Properties', 
    logo: 'https://prawdzikproperties.com/wp-content/uploads/2021/04/Prawdzik-Properties-Logo-Horizontal-Color.png',
    fallback: 'Prawdzik Properties'
  },
  { 
    name: 'Cleaning Partner', 
    logo: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=200',
    fallback: 'Premium Cleaning Services'
  },
];

export default function AffiliatePartners() {
  return (
    <section className="py-16 bg-white border-t border-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-navy-900 uppercase tracking-widest">Our Affiliate Partners</h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          {partners.map((partner) => (
            <motion.div
              key={partner.name}
              whileHover={{ scale: 1.1 }}
              className="h-12 md:h-16 flex items-center justify-center"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-full max-w-[200px] object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-lg font-bold text-navy-400 whitespace-nowrap">${partner.fallback || partner.name}</span>`;
                  }
                }}
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
