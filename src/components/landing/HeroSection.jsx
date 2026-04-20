import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiCreditCard, FiPieChart } from 'react-icons/fi';

const HeroSection = () => {
 return (
 <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
 {/* Background gradients */}
 <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
 <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[120px]"/>
 <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px]"/>
 </div>

 <div className="max-w-7xl px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"style={{ margin: '0 auto' }}>
 {/* Left Content */}
 <Motion.div 
 initial={{ opacity: 0, x: -50 }}
 animate={{ opacity: 1, x: 0 }}
 transition={{ duration: 0.8, ease: 'easeOut' }}
 className="flex flex-col gap-6 relative z-10"
 >
 <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-indigo-500/20 w-fit backdrop-blur-md">
 <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-500 animate-pulse"/>
 <span className="text-sm font-medium text-indigo-600">Powering Modern Finance</span>
 </div>
 
 <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900"style={{ lineHeight: 1.1 }}>
 <span className="block mb-2">Take Control of Your</span>
 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 block">Financial Future</span>
 </h1>
 
 <p className="text-lg md:text-xl text-slate-600 max-w-xl">
 Track expenses, analyze trends, and build automated budgets with our premium dashboard designed for clarity and peace of mind.
 </p>
 
 <div className="flex flex-wrap items-center gap-4 mt-4">
 <Link to="/login"className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 group">
 Get Started Free
 <FiArrowRight className="group-hover:translate-x-1 transition-transform"/>
 </Link>
 <Link to="/login"className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-slate-200 bg-white/50 font-semibold text-slate-700 hover:bg-slate-100 :bg-slate-800 transition-all backdrop-blur-md">
 View Live Demo
 </Link>
 </div>
 
 <div className="flex items-center gap-6 mt-8 text-sm font-medium text-slate-500">
 <div className="flex items-center gap-2"><FiPieChart className="text-indigo-500"/> Smart Analytics</div>
 <div className="flex items-center gap-2"><FiCreditCard className="text-purple-500"/> Secure Tracking</div>
 <div className="flex items-center gap-2"><FiTrendingUp className="text-emerald-500"/> Growth Focused</div>
 </div>
 </Motion.div>

 {/* Right Content - Dashboard Preview */}
 <Motion.div 
 initial={{ opacity: 0, y: 50, rotateX: 10 }}
 animate={{ opacity: 1, y: 0, rotateX: 0 }}
 transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
 className="relative z-10 perspective-1000"
 style={{ perspective:"1000px"}}
 >
 <div 
   className="relative rounded-2xl border border-white/20 bg-white/40 backdrop-blur-xl shadow-2xl p-4 overflow-hidden transform hover:-translate-y-2 transition-all duration-500"
 >
 {/* Fake Dashboard Top Bar */}
 <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/20">
 <div className="h-6 w-32 bg-slate-200 rounded-md animate-pulse"></div>
 <div className="flex gap-2">
 <div className="h-8 w-8 rounded-full bg-indigo-100"></div>
 </div>
 </div>
 
 {/* Fake Dashboard Grid */}
 <div className="grid grid-cols-2 gap-4 mb-4">
 <div className="p-4 rounded-xl bg-white/60 border border-white/30">
 <div className="text-sm text-slate-500 mb-1">Total Balance</div>
 <div className="text-2xl font-bold text-slate-800">$24,562.00</div>
 <div className="text-emerald-500 text-xs mt-2 flex items-center gap-1">+12.5% this month</div>
 </div>
 <div className="p-4 rounded-xl bg-white/60 border border-white/30 text-right">
 <div className="text-sm text-slate-500 mb-1">Monthly Spend</div>
 <div className="text-2xl font-bold text-slate-800">$3,240.50</div>
 <div className="text-rose-500 text-xs mt-2 flex items-center justify-end gap-1">+2.1% from last</div>
 </div>
 </div>
 
 {/* Fake Dashboard Chart Area */}
 <div className="h-40 rounded-xl bg-gradient-to-t from-indigo-50/50 to-transparent border border-white/30 p-4 flex items-end gap-2">
 {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
 <div key={i} className="flex-1 bg-indigo-500/80 rounded-t-sm transition-all duration-1000"style={{ height:`${h}%`}}></div>
 ))}
 </div>

 {/* Glowing orb overlay for the glass card */}
 <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/30 blur-[50px] rounded-full pointer-events-none"></div>
 </div>
 </Motion.div>
 </div>
 </section>
 );
};

export default HeroSection;


