import React from 'react';
import { motion } from 'motion/react';
import { Newspaper, ArrowRight, TrendingUp, ShieldCheck } from 'lucide-react';

const newsletters = [
  {
    title: 'How To Run The Numbers On A Rental Property',
    description: 'A comprehensive guide on evaluating rental properties for maximum ROI.',
    icon: TrendingUp,
    date: 'April 2026',
  },
  {
    title: 'Introducing Obligo: The Future of Security Deposits',
    description: 'Learn how Obligo is revolutionizing the security deposit process for landlords and residents.',
    icon: ShieldCheck,
    date: 'March 2026',
  },
];

export default function WeeklyNewsletter() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">Weekly Newsletter</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            Stay updated with the latest trends in property management and real estate in Hoboken and Jersey City.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {newsletters.map((newsletter, index) => (
            <motion.div
              key={newsletter.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-navy-100 group hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold-50 flex items-center justify-center mb-8 group-hover:bg-gold-500 group-hover:text-navy-900 transition-all">
                <newsletter.icon className="w-8 h-8 text-gold-600 group-hover:text-navy-900" />
              </div>
              <p className="text-gold-600 font-bold text-sm uppercase tracking-widest mb-4">{newsletter.date}</p>
              <h3 className="text-2xl font-bold text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">
                {newsletter.title}
              </h3>
              <p className="text-navy-600 leading-relaxed mb-8">
                {newsletter.description}
              </p>
              <button className="flex items-center space-x-2 font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                <span>Read Full Article</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-white p-12 rounded-3xl border border-navy-100 shadow-xl max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Newspaper className="w-10 h-10 text-gold-500" />
          </div>
          <h2 className="text-3xl font-bold text-navy-900 mb-6">Subscribe to Our Newsletter</h2>
          <p className="text-navy-600 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Get the latest insights delivered straight to your inbox every week.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-grow bg-navy-50 border border-navy-100 rounded-xl px-6 py-4 text-navy-900 focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 transition-all"
            />
            <button className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-10 py-4 rounded-xl transition-all shadow-lg shadow-navy-900/20">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
