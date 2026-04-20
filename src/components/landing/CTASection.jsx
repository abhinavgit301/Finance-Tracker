import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const CTASection = () => {
 return (
 <section className="py-32 relative overflow-hidden flex items-center justify-center bg-white">
 {/* Background Glow */}
 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-rose-500/30 blur-[100px] rounded-full pointer-events-none opacity-50"></div>
 
 <div className="w-full max-w-4xl mx-auto px-6 relative z-10 text-center">
 <Motion.h2 
 initial={{ opacity: 0, scale: 0.95 }}
 whileInView={{ opacity: 1, scale: 1 }}
 viewport={{ once: true }}
 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6"
 >
 Ready to take control?
 </Motion.h2>
 <Motion.p 
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.1 }}
 className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto"
 >
 Join today and experience the most intuitive, beautiful, and secure personal finance dashboard ever built.
 </Motion.p>
 
 <Motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.2 }}
 className="flex flex-col sm:flex-row items-center justify-center gap-4"
 >
 <Link to="/login"className="inline-flex items-center justify-center px-8 py-4 w-full sm:w-auto rounded-xl bg-slate-900 text-white font-semibold hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 gap-2 group">
 Open Your Free Account
 <FiArrowRight className="group-hover:translate-x-1 transition-transform"/>
 </Link>
 <Link to="/login"className="inline-flex items-center justify-center px-8 py-4 w-full sm:w-auto rounded-xl border border-slate-200 bg-white font-semibold text-slate-700 hover:bg-slate-50 :bg-slate-800 transition-all text-center">
 Contact Sales
 </Link>
 </Motion.div>
 </div>
 </section>
 );
};

export default CTASection;


