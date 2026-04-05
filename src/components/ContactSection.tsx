import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Calendar } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="py-24 bg-navy-50 relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-navy-900/5 -skew-x-12 transform translate-x-1/4 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-navy-900 mb-6">
                Ready to Experience <span className="text-gold-600">Better</span> Management?
              </h2>
              <p className="text-lg text-navy-600 mb-10 leading-relaxed">
                Whether you're a property owner looking for professional management or a resident searching for your next home, we're here to help.
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                { icon: Phone, label: 'Call Us', value: '551-209-2540', href: 'tel:551-209-2540' },
                { icon: Mail, label: 'Email Us', value: 'info@vizapropertymanagement.com', href: 'mailto:info@vizapropertymanagement.com' },
                { icon: MapPin, label: 'Visit Us', value: '50 Harrison St, PH 449, Hoboken, NJ, 07030', href: 'https://maps.google.com' },
              ].map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:bg-gold-500 group-hover:text-navy-900 transition-all">
                    <item.icon className="w-6 h-6 text-gold-600 group-hover:text-navy-900" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-400 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 p-8 bg-white rounded-3xl shadow-xl border border-navy-100"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900">Schedule a Consultation</h4>
                  <p className="text-sm text-navy-500">Book a 30-minute discovery call with our team.</p>
                </div>
              </div>
              <a
                href="https://calendly.com/thomas-vizapropertymanagement/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-navy-900 hover:bg-navy-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-navy-900/20"
              >
                Book Now via Calendly
              </a>
            </motion.div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl shadow-2xl shadow-navy-900/10 border border-navy-50"
          >
            <h3 className="text-2xl font-bold text-navy-900 mb-8">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-700 ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-navy-50 border border-navy-100 rounded-xl px-5 py-4 text-navy-900 focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-navy-700 ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-navy-50 border border-navy-100 rounded-xl px-5 py-4 text-navy-900 focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-700 ml-1">Subject</label>
                <select className="w-full bg-navy-50 border border-navy-100 rounded-xl px-5 py-4 text-navy-900 focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all appearance-none">
                  <option>Rental Management Inquiry</option>
                  <option>HOA Management Inquiry</option>
                  <option>Available Apartments</option>
                  <option>Maintenance Request</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-700 ml-1">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help you today?"
                  className="w-full bg-navy-50 border border-navy-100 rounded-xl px-5 py-4 text-navy-900 focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all resize-none"
                />
              </div>
              <button className="w-full flex items-center justify-center space-x-3 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-5 rounded-xl transition-all shadow-lg shadow-gold-500/20 group">
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
