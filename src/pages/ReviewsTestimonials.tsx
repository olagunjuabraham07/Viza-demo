import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Property Owner',
    content: 'ViZa has transformed how I manage my rental units. Their attention to detail and 24/7 support is unmatched in Hoboken.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'HOA Board Member',
    content: 'The financial transparency and professional communication provided by ViZa have been a game-changer for our community.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Resident',
    content: 'As a tenant, I appreciate how quickly they respond to maintenance requests. It makes living in their managed buildings a breeze.',
    rating: 5,
  },
];

export default function ReviewsTestimonials() {
  return (
    <div className="pt-32 pb-24 bg-navy-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-navy-900 mb-6">Client Testimonials</h1>
          <p className="text-xl text-navy-600 max-w-2xl mx-auto">
            Read what our clients have to say about their experience with ViZa Property Management.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-navy-100 relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-navy-200 opacity-50" />
              <div className="flex mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                ))}
              </div>
              <p className="text-navy-700 italic mb-8 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-bold text-navy-900">{testimonial.name}</h4>
                <p className="text-sm text-navy-500 uppercase tracking-wider font-semibold">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-navy-900 p-12 rounded-3xl text-center text-white border border-white/10 shadow-2xl shadow-navy-900/20">
          <h2 className="text-3xl font-bold mb-6">Featured in "The Hoboken Girl"</h2>
          <p className="text-navy-200 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Click on link below to view our article featured in “The Hoboken Girl”
          </p>
          <a
            href="https://www.hobokengirl.com/property-management-hoboken-jersey-city-nj-viza/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-navy-900 px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold-500/20"
          >
            <span>The Hoboken Girl Article</span>
          </a>
        </div>
      </div>
    </div>
  );
}
