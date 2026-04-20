import React, { useRef } from 'react';
import { motion as Motion, useScroll, useTransform } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const StickyScrollSection = () => {
 const containerRef = useRef(null);
 const { scrollYProgress } = useScroll({
 target: containerRef,
 offset: ["start start","end end"]
 });

 // Animate the fake UI cards moving up as we scroll
 const y1 = useTransform(scrollYProgress, [0, 1], [0, -400]);
 const y2 = useTransform(scrollYProgress, [0, 1], [100, -300]);
 const y3 = useTransform(scrollYProgress, [0, 1], [200, -200]);
 const y4 = useTransform(scrollYProgress, [0, 1], [300, -100]);

 return (
 <section ref={containerRef} className="relative h-[200vh] bg-slate-50 border-b border-slate-200">
 <div className="sticky top-0 h-screen flex items-center overflow-hidden">
 <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
 
 {/* Left: Sticky Text */}
 <div className="flex flex-col gap-6 max-w-lg">
 <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium w-fit">
 Workflow
 </div>
 <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
 A Seamless <br/> Experience
 </h2>
 <p className="text-lg text-slate-600">
 Stop juggling spreadsheets. We bring your bank accounts, credit cards, and investments into one unified, effortlessly manageable view.
 </p>
 
 <ul className="space-y-4 mt-4">
 {['Secure OAuth bank connections', 'Real-time transaction syncing', 'Automated categorization tracking'].map((item, i) => (
 <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
 <FiCheckCircle className="text-emerald-500 w-5 h-5 flex-shrink-0"/>
 {item}
 </li>
 ))}
 </ul>
 </div>

 {/* Right: Scrolling Cards Container */}
 <div className="relative h-[600px] hidden lg:block w-full perspective-1000">
 {/* Background Blur blob */}
 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-600/30 blur-[80px] rounded-full pointer-events-none"></div>

 {/* Card 1 */}
 <Motion.div 
 style={{ y: y1 }}
 className="absolute left-1/2 -translate-x-1/2 top-0 w-full max-w-[400px] p-5 rounded-2xl bg-white shadow-2xl border border-slate-200 backdrop-blur-xl z-30"
 >
 <div className="flex items-center justify-between mb-4">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">S</div>
 <div>
 <div className="font-semibold text-slate-900">Salary Deposit</div>
 <div className="text-xs text-slate-500">Today, 9:00 AM</div>
 </div>
 </div>
 <div className="font-bold text-emerald-500">+$4,250.00</div>
 </div>
 </Motion.div>

 {/* Card 2 */}
 <Motion.div 
 style={{ y: y2 }}
 className="absolute left-1/2 -translate-x-1/2 top-32 w-full max-w-[400px] p-5 rounded-2xl bg-white/90 shadow-2xl border border-slate-200 backdrop-blur-xl z-20"
 >
 <div className="flex items-center justify-between mb-4">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">N</div>
 <div>
 <div className="font-semibold text-slate-900">Netflix Subscription</div>
 <div className="text-xs text-slate-500">Yesterday</div>
 </div>
 </div>
 <div className="font-bold text-slate-900">-$15.99</div>
 </div>
 </Motion.div>

 {/* Card 3 */}
 <Motion.div 
 style={{ y: y3 }}
 className="absolute left-1/2 -translate-x-1/2 top-64 w-full max-w-[400px] p-5 rounded-2xl bg-white/90 shadow-2xl border border-slate-200 backdrop-blur-xl z-20"
 >
 <div className="flex items-center justify-between mb-4">
 <div className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">M</div>
 <div>
 <div className="font-semibold text-slate-900">McDonald's Dinner</div>
 <div className="text-xs text-slate-500">Yesterday</div>
 </div>
 </div>
 <div className="font-bold text-slate-900">-$4.59</div>
 </div>
 </Motion.div>


 {/* Card 4 */}
 <Motion.div
 style={{ y: y4 }}
 className="absolute left-1/2 -translate-x-1/2 top-96 w-full max-w-[400px] p-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl text-white z-10"
 >
    <div className="text-l text-white mb-1">Monthly Budget Status</div>
    <div className="text-2xl font-bold mb-4">On Track</div>
    <div className="w-full bg-black/20 rounded-full h-2 mb-2">
        <div className="bg-white h-2 rounded-full w-[65%]"></div>
    </div>
    <div className="flex justify-between text-xs text-white">
        <span>$2,100 spent</span>
        <span>$3,500 limit</span>
    </div>
 </Motion.div>
 

 </div>
 </div>
 </div>
 </section>
 );
};

export default StickyScrollSection;


