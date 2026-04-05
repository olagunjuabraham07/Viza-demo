import React from 'react';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import ContactSection from '@/components/ContactSection';
import AffiliatePartners from '@/components/AffiliatePartners';
import InstagramFeed from '@/components/InstagramFeed';
import { motion } from 'motion/react';
import { ExternalLink, Newspaper, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main>
      <Hero />
      
      {/* Featured Article Section */}
      <section className="py-12 bg-white border-y border-navy-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8 bg-navy-50 p-8 rounded-3xl border border-navy-100"
          >
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                <Newspaper className="w-8 h-8 text-gold-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-navy-900 mb-1">Featured in "The Hoboken Girl"</h3>
                <p className="text-navy-600">Read about our unique approach to property management in the local community.</p>
              </div>
            </div>
            <a
              href="https://www.hobokengirl.com/property-management-hoboken-jersey-city-nj-viza/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-white hover:bg-navy-900 hover:text-white text-navy-900 px-6 py-3 rounded-xl font-bold border border-navy-200 transition-all shadow-sm group"
            >
              <span>Read Article</span>
              <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      <Services />
      
      <AffiliatePartners />

      {/* About Section Snippet */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
                  alt="Hoboken Cityscape"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold-500 rounded-3xl -z-10 hidden lg:block" />
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-navy-900/10 rounded-full -z-10 blur-3xl" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-600 font-bold uppercase tracking-widest text-sm mb-4 block">About ViZa Property Management</span>
              <h2 className="text-4xl font-bold text-navy-900 mb-6 leading-tight">
                A Local Team with a <span className="text-gold-600">Global</span> Standard of Excellence
              </h2>
              <p className="text-lg text-navy-600 mb-8 leading-relaxed">
                Based in the heart of Hoboken, ViZa Property Management was founded on the principle that property management should be personal, transparent, and efficient. We leverage modern technology while maintaining the local touch that our community deserves.
              </p>
              <div className="space-y-4 mb-10">
                {[
                  'Locally owned and operated in Hoboken, NJ',
                  'Specialized in both Residential and HOA Management',
                  'Commitment to New Jersey Laws Against Discrimination',
                  'Transparent financial reporting for all owners',
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-gold-500" />
                    </div>
                    <span className="text-navy-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/team"
                  className="inline-flex items-center space-x-2 bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-navy-900/20"
                >
                  <span>Meet Our Team</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a
                  href="/rental-management"
                  className="inline-flex items-center space-x-2 bg-white hover:bg-navy-50 text-navy-900 px-8 py-4 rounded-xl font-bold border border-navy-200 transition-all shadow-sm group"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <InstagramFeed />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
