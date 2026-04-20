import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FiPieChart, FiRefreshCw, FiTarget, FiBarChart2 } from 'react-icons/fi';

const features = [
  {
    title: 'Instant Budget Insights',
    description: 'Track spending categories in real time so you always know where your money is going.',
    color: 'from-indigo-500 to-violet-500',
    icon: <FiPieChart size={24} />
  },
  {
    title: 'Automated Expense Tracking',
    description: 'Save time with recurring payments and intelligent categorization that updates automatically.',
    color: 'from-emerald-500 to-teal-500',
    icon: <FiRefreshCw size={24} />
  },
  {
    title: 'Goal-Based Saving',
    description: 'Set custom savings goals and monitor progress with friendly reminders and visual cues.',
    color: 'from-fuchsia-500 to-pink-500',
    icon: <FiTarget size={24} />
  },
  {
    title: 'Analytics That Matter',
    description: 'Deep insights into cash flow, spending behavior, and progress toward your financial milestones.',
    color: 'from-orange-400 to-amber-500',
    icon: <FiBarChart2 size={24} />
  }
];

const FeatureCard = ({ feature, index }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative p-6 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 border border-slate-200"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>

      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-6 shadow-lg`}>
        {feature.icon}
      </div>

      <h3 className="text-xl font-semibold text-slate-900 mb-3">
        {feature.title}
      </h3>

      <p className="text-slate-600 leading-relaxed text-sm">
        {feature.description}
      </p>
    </Motion.div>
  );
};

const FeaturesSection = () => {
 return (
 <section className="py-24 relative overflow-hidden bg-white/50 backdrop-blur-sm border-y border-slate-200">
 <div className="w-full max-w-7xl mx-auto px-6">
 <div className="text-center mb-16 max-w-2xl mx-auto">
 <Motion.h2 
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4"
 >
 Everything you need, <br />
 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">nothing you don't.</span>
 </Motion.h2>
 <Motion.p 
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.1 }}
 className="text-lg text-slate-600"
 >
 A carefully curated suite of tools designed to give you absolute clarity and control over your personal finances.
 </Motion.p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 {features.map((feature, index) => (
 <FeatureCard key={index} feature={feature} index={index} />
 ))}
 </div>
 </div>
 </section>
 );
};

export default FeaturesSection;


