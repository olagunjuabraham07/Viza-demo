import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Instagram, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    name: 'Business Services',
    type: 'dropdown',
    links: [
      { name: 'Rental Management', path: '/rental-management' },
      { name: 'HOA Management', path: '/hoa-management' },
    ]
  },
  {
    name: 'About Us',
    type: 'dropdown',
    links: [
      { name: 'Team', path: '/team' },
      { name: 'Reviews/Testimonials', path: '/reviewstestimonials' },
      { name: 'Weekly Newsletter', path: '/weeklynewsletter' },
    ]
  },
  { name: 'Availability', path: '/availability', type: 'link' },
  { name: 'Landlords', path: '/landlords', type: 'link' },
  { name: 'Residents', path: '/residents', type: 'link' },
  { name: 'Communities', path: '/communities', type: 'link' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if the header should be transparent
  const shouldBeTransparent = isHomePage && !isScrolled && !isOpen;

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        shouldBeTransparent ? 'bg-transparent py-5' : 'bg-white/95 backdrop-blur-md shadow-md py-3'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="flex items-center">
              <svg width="40" height="40" viewBox="0 0 100 100" className={cn(
                "transition-colors duration-300",
                shouldBeTransparent ? "text-white" : "text-navy-900"
              )}>
                <path d="M20 20 L40 80 L60 20 L80 80" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="25" cy="25" r="8" className="text-blue-500 fill-current" />
                <circle cx="75" cy="75" r="8" className="text-blue-500 fill-current" />
              </svg>
              <div className="ml-3 flex flex-col">
                <span className={cn(
                  "text-2xl font-bold leading-none tracking-tight uppercase transition-colors duration-300",
                  shouldBeTransparent ? "text-white" : "text-navy-900"
                )}>ViZa</span>
                <span className={cn(
                  "text-sm font-light tracking-widest uppercase transition-colors duration-300",
                  shouldBeTransparent ? "text-white/80" : "text-navy-700"
                )}>Property Management</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              item.type === 'dropdown' ? (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={cn(
                      "flex items-center space-x-1 text-[15px] font-medium transition-colors py-2 relative",
                      shouldBeTransparent ? "text-white hover:text-gold-400" : "text-navy-800 hover:text-gold-600",
                      activeDropdown === item.name && !shouldBeTransparent && "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-navy-900",
                      activeDropdown === item.name && shouldBeTransparent && "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white"
                    )}
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      activeDropdown === item.name && "rotate-180"
                    )} />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute left-0 mt-0 w-64 bg-white shadow-xl border border-gray-100 py-2 z-50"
                      >
                        {item.links?.map((link) => (
                          <Link
                            key={link.name}
                            to={link.path}
                            className="block px-6 py-3 text-[14px] text-navy-800 hover:bg-navy-50 hover:text-gold-600 transition-colors"
                          >
                            {link.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.path!}
                  className={cn(
                    "text-[15px] font-medium transition-colors py-2",
                    shouldBeTransparent ? "text-white hover:text-gold-400" : "text-navy-800 hover:text-gold-600"
                  )}
                >
                  {item.name}
                </Link>
              )
            ))}
            
            <a
              href="tel:551-209-2540"
              className={cn(
                "flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg",
                shouldBeTransparent 
                  ? "bg-white text-navy-900 hover:bg-white/90 shadow-white/10"
                  : "bg-navy-900 text-white hover:bg-navy-800 shadow-navy-900/10"
              )}
            >
              <Phone className="w-4 h-4" />
              <span>551-209-2540</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-md transition-colors",
                shouldBeTransparent ? "text-white" : "text-navy-900"
              )}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => (
                item.type === 'dropdown' ? (
                  <div key={item.name} className="border-b border-gray-50 last:border-0">
                    <button
                      onClick={() => setMobileExpanded(mobileExpanded === item.name ? null : item.name)}
                      className="flex items-center justify-between w-full px-3 py-4 text-base font-bold text-navy-900 hover:bg-gray-50"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={cn(
                        "w-5 h-5 transition-transform",
                        mobileExpanded === item.name && "rotate-180"
                      )} />
                    </button>
                    
                    <AnimatePresence>
                      {mobileExpanded === item.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-navy-50/50"
                        >
                          {item.links?.map((link) => (
                            <Link
                              key={link.name}
                              to={link.path}
                              className="block px-8 py-3 text-sm font-medium text-navy-700 hover:text-gold-600"
                            >
                              {link.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path!}
                    className="block px-3 py-4 text-base font-bold text-navy-900 border-b border-gray-50 last:border-0 hover:bg-gray-50"
                  >
                    {item.name}
                  </Link>
                )
              ))}

              <div className="pt-4 flex flex-col space-y-4">
                <a
                  href="tel:551-209-2540"
                  className="flex items-center justify-center space-x-2 bg-navy-900 text-white px-4 py-3 rounded-lg font-semibold"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Us Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
