import React from 'react';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import StickyScrollSection from '../components/landing/StickyScrollSection';
import AnalyticsPreviewSection from '../components/landing/AnalyticsPreviewSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import CTASection from '../components/landing/CTASection';
import LandingFooter from '../components/landing/LandingFooter';
import { motion as Motion, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';

const Landing = () => {
 // Smooth scroll progress bar at the top
 const { scrollYProgress } = useScroll();
 const scaleX = useSpring(scrollYProgress, {
 stiffness: 100,
 damping: 30,
 restDelta: 0.001
 });

 return (
 <div className="bg-slate-50 min-h-screen font-sans text-slate-900">
 {/* Scroll Progress Bar */}
 <Motion.div
 className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-50"
 style={{ scaleX }}
 />

 {/* Very subtle grid background for the whole page */}
 <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
 style={{ backgroundImage: 'linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
 />

 {/* Top Navbar specifically for Landing Page */}
 <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
 <div className="w-full max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"style={{ margin: '0 auto' }}>
 <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-800">
  <div className="w-8 h-8 flex items-center justify-center">
     <img src="/main icon.svg" alt="FinanceSync Icon" className="w-full h-full" />
  </div>
 FinanceSync
 </div>
 <div className="flex items-center gap-4">
 <Link to="/login"className="hidden sm:inline-flex items-center justify-center h-10 px-4 text-sm font-medium text-slate-600 hover:text-slate-900 :text-white transition-colors">
 Log in
 </Link>
 <Link to="/login"className="inline-flex items-center justify-center h-10 px-5 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 :bg-slate-100 transition-colors shadow-sm">
 Get Started
 </Link>
 </div>
 </div>
 </nav>

 {/* Main Content */}
 <main className="relative z-10">
 <HeroSection />
 <FeaturesSection />
 <StickyScrollSection />
 <AnalyticsPreviewSection />
 <TestimonialsSection />
 <CTASection />
 </main>

 {/* Footer */}
 <LandingFooter />
 </div>
 );
};

export default Landing;
