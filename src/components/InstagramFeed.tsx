import React from 'react';
import { motion } from 'motion/react';
import { Instagram, ExternalLink } from 'lucide-react';

const instagramPosts = [
  { id: 1, url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400' },
  { id: 2, url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400' },
  { id: 3, url: 'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&q=80&w=400' },
  { id: 4, url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=400' },
  { id: 5, url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
  { id: 6, url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
];

export default function InstagramFeed() {
  return (
    <section className="py-24 bg-navy-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4 flex items-center gap-4">
              <Instagram className="w-10 h-10 text-gold-500" />
              Follow Us on Instagram
            </h2>
            <p className="text-navy-300 text-lg">
              Get a glimpse into the communities we manage and stay updated with local news.
            </p>
          </div>
          <a
            href="https://www.instagram.com/vizapropertymanagement/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-navy-900 px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-gold-500/20"
          >
            <span>@vizapropertymanagement</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer"
            >
              <img
                src={post.url}
                alt={`Instagram Post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
