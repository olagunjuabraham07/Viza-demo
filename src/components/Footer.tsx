import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Mission */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="flex items-center">
                <svg width="40" height="40" viewBox="0 0 100 100" className="text-white">
                  <path d="M20 20 L40 80 L60 20 L80 80" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="25" cy="25" r="8" className="text-blue-400 fill-current" />
                  <circle cx="75" cy="75" r="8" className="text-blue-400 fill-current" />
                </svg>
                <div className="ml-3 flex flex-col">
                  <span className="text-2xl font-bold text-white leading-none tracking-tight uppercase">ViZa</span>
                  <span className="text-xs font-light text-navy-300 tracking-widest uppercase">Property Management</span>
                </div>
              </div>
            </Link>
            <p className="text-navy-300 leading-relaxed max-w-xs">
              Providing premium property management services in Hoboken and Jersey City since 2015. We focus on community, transparency, and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/vizapropertymanagement/" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-gold-400 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Rental Management', path: '/rental-management' },
                { name: 'HOA Management', path: '/hoa-management' },
                { name: 'Team', path: '/team' },
                { name: 'Reviews/Testimonials', path: '/reviewstestimonials' },
                { name: 'Weekly Newsletter', path: '/weeklynewsletter' },
                { name: 'Availability', path: '/availability' },
                { name: 'Landlords', path: '/landlords' },
                { name: 'Residents', path: '/residents' },
                { name: 'Communities', path: '/communities' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-navy-300 hover:text-gold-400 transition-colors flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-gold-400 uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <p className="text-navy-300 leading-relaxed">
                  50 Harrison St, PH 449<br />Hoboken, NJ, 07030
                </p>
              </li>
              <li className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <a href="tel:551-209-2540" className="text-navy-300 hover:text-gold-400 transition-colors">
                  551-209-2540
                </a>
              </li>
              <li className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold-400" />
                </div>
                <a href="mailto:info@vizapropertymanagement.com" className="text-navy-300 hover:text-gold-400 transition-colors break-all">
                  info@vizapropertymanagement.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-gold-400 uppercase tracking-widest">Stay Updated</h4>
            <p className="text-navy-300 mb-6 text-sm">
              Subscribe to our weekly newsletter for market updates and community news.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button className="w-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 rounded-lg transition-all shadow-lg shadow-gold-500/10">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-navy-400">
          <p>© {currentYear} ViZa Property Management. All rights reserved.</p>
          <div className="flex space-x-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <p className="text-center md:text-right max-w-xs">
            Licensed Real Estate Broker. Equal Housing Opportunity.
          </p>
        </div>
      </div>
    </footer>
  );
}
