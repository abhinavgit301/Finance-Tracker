import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
 {
 name:"Sarah Jenkins",
 role:"Freelance Designer",
 content:"This dashboard completely changed how I look at my erratic income. The budgeting tools are flexible enough to handle freelancing, and the UI is just gorgeous.",
 initials:"SJ",
 color:"bg-purple-100 text-purple-600"
 },
 {
 name:"Michael Chen",
 role:"Software Engineer",
 content:"Finally, a finance app that feels like a modern SaaS product instead of a 90s spreadsheet. The dark mode is perfect, and the analytics are incredibly responsive.",
 initials:"MC",
 color:"bg-emerald-100 text-emerald-600"
 },
 {
 name:"Elena Rodriguez",
 role:"Small Business Owner",
 content:"The recurring transaction tracking saved me at least $200 in the first month by catching subscriptions I forgot I had. Highly recommended.",
 initials:"ER",
 color:"bg-blue-100 text-blue-600"
 }
];

const TestimonialsSection = () => {
 return (
 <section className="py-24 bg-slate-50 border-b border-slate-200">
 <div className="w-full max-w-7xl mx-auto px-6">
 <div className="text-center mb-16">
 <Motion.h2 
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
 >
 Loved by people who care about design.
 </Motion.h2>
 <p className="text-slate-600">Join thousands of users who have upgraded their financial clarity.</p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 {testimonials.map((testimonial, index) => (
 <Motion.div
 key={index}
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: index * 0.1 }}
 className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative"
 >
 <div className="flex text-amber-400 mb-6">
 {[...Array(5)].map((_, i) => (
 <FiStar key={i} className="fill-current w-5 h-5"/>
 ))}
 </div>
 <p className="text-slate-700 mb-8 leading-relaxed">
"{testimonial.content}"
 </p>
 <div className="flex items-center gap-4 mt-auto">
 <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold font-serif ${testimonial.color}`}>
 {testimonial.initials}
 </div>
 <div>
 <div className="font-semibold text-slate-900">{testimonial.name}</div>
 <div className="text-sm text-slate-500">{testimonial.role}</div>
 </div>
 </div>
 </Motion.div>
 ))}
 </div>
 </div>
 </section>
 );
};

export default TestimonialsSection;


