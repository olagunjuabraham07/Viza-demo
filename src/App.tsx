/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import RentalManagement from '@/pages/RentalManagement';
import HOAManagement from '@/pages/HOAManagement';
import Team from '@/pages/Team';
import ReviewsTestimonials from '@/pages/ReviewsTestimonials';
import WeeklyNewsletter from '@/pages/WeeklyNewsletter';
import Availability from '@/pages/Availability';
import Landlords from '@/pages/Landlords';
import Residents from '@/pages/Residents';
import Communities from '@/pages/Communities';
import ContactUs from '@/pages/ContactUs';
import { motion, AnimatePresence } from 'motion/react';

// Simple Page Transition Wrapper
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/rental-management" element={<PageWrapper><RentalManagement /></PageWrapper>} />
              <Route path="/hoa-management" element={<PageWrapper><HOAManagement /></PageWrapper>} />
              <Route path="/team" element={<PageWrapper><Team /></PageWrapper>} />
              <Route path="/reviewstestimonials" element={<PageWrapper><ReviewsTestimonials /></PageWrapper>} />
              <Route path="/weeklynewsletter" element={<PageWrapper><WeeklyNewsletter /></PageWrapper>} />
              <Route path="/availability" element={<PageWrapper><Availability /></PageWrapper>} />
              <Route path="/landlords" element={<PageWrapper><Landlords /></PageWrapper>} />
              <Route path="/residents" element={<PageWrapper><Residents /></PageWrapper>} />
              <Route path="/communities" element={<PageWrapper><Communities /></PageWrapper>} />
              <Route path="/contact-us" element={<PageWrapper><ContactUs /></PageWrapper>} />
              <Route path="*" element={<PageWrapper><Home /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
