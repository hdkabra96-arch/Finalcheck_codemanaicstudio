/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Layout utilities
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page imports
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Courses from './pages/Courses';
import Resources from './pages/Resources';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import RefundPolicy from './pages/RefundPolicy';
import Login from './pages/Login';
import Register from './pages/Register';
import DynamicPage from './pages/DynamicPage';
import DashboardLayout from './pages/dashboard/DashboardLayout';

// Product Page imports
import PdfSolution from './pages/product/PdfSolution';
import ImageSolution from './pages/product/ImageSolution';
import VideoSolution from './pages/product/VideoSolution';
import WebsiteThemes from './pages/product/WebsiteThemes';
import Education from './pages/product/Education';
import Cbse from './pages/product/Cbse';
import Gseb from './pages/product/Gseb';
import College from './pages/product/College';

import { CurrencyProvider } from './services/currency';

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      
      {/* Show header navbar on public pages only */}
      {!isDashboard && <Navbar />}

      {/* Global Scroll trigger transition */}
      <ScrollToTop />

      {/* Page Routing */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/product/pdf-solution" element={<PdfSolution />} />
          <Route path="/product/image-solution" element={<ImageSolution />} />
          <Route path="/product/video-solution" element={<VideoSolution />} />
          <Route path="/product/website-themes" element={<WebsiteThemes />} />
          <Route path="/product/education" element={<Education />} />
          <Route path="/product/education/cbse" element={<Cbse />} />
          <Route path="/product/education/gseb" element={<Gseb />} />
          <Route path="/product/education/college" element={<College />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/software" element={<Resources />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/p/:slug" element={<DynamicPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<DashboardLayout />} />
        </Routes>
      </div>

      {/* Show WhatsApp floated connector and Professional Footer on public pages only */}
      {!isDashboard && (
        <>
          <WhatsAppButton />
          <Footer />
        </>
      )}

    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <Router>
        <AppContent />
      </Router>
    </CurrencyProvider>
  );
}
