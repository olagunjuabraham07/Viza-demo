import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Building2, Home } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000"
          alt="Modern Hoboken Architecture"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold-500/20 text-gold-400 text-sm font-semibold tracking-wider uppercase mb-6 border border-gold-500/30">
              Hoboken & Jersey City Specialists
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Elevating <span className="text-gold-400">Property</span> Management Standards
            </h1>
            <p className="text-xl text-navy-100 mb-10 leading-relaxed max-w-lg">
              Comprehensive rental and HOA management solutions tailored for modern communities and property owners in New Jersey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/availability"
                className="flex items-center justify-center space-x-2 bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg shadow-gold-500/20"
              >
                <Home className="w-5 h-5" />
                <span>Available Apartments</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact-us"
                className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-lg font-bold text-lg backdrop-blur-sm transition-colors"
              >
                <span>Get in Contact</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 30 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 border-t border-white/10 pt-8"
          >
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-navy-300 text-sm uppercase tracking-wider">Units Managed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-navy-300 text-sm uppercase tracking-wider">Support Ready</p>
            </div>
            <div className="hidden sm:block">
              <p className="text-3xl font-bold text-white">98%</p>
              <p className="text-navy-300 text-sm uppercase tracking-wider">Tenant Satisfaction</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-t from-navy-900/50 to-transparent pointer-events-none" />
    </section>
  );
}
