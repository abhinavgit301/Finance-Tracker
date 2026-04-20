import React from 'react';
import { FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const LandingFooter = () => {
 return (
 <footer className="bg-white border-t border-slate-200 py-12">
 <div className="w-full max-w-7xl px-6 grid grid-cols-1 md:grid-cols-4 gap-8"style={{ margin: '0 auto' }}>
 
 {/* Brand */}
 <div className="col-span-1 md:col-span-1">
 <div className="flex items-center gap-2 mb-4">
 <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg">
 <img src="/main icon.svg" alt="FinanceSync Icon" className="w-full h-full" />
 </div>
 <span className="font-bold text-xl text-slate-800 tracking-tight">FinanceSync</span>
 </div>
 <p className="text-slate-500 text-sm mb-6 max-w-xs">
 Designing the best personal finance experience on the web. Secure, Fast, and Beautiful.
 </p>
 <div className="flex items-center gap-4 text-slate-400">
 <a href="#"className="hover:text-indigo-500 transition-colors"><FiTwitter className="w-5 h-5"/></a>
 <a href="#"className="hover:text-indigo-500 transition-colors"><FiGithub className="w-5 h-5"/></a>
 <a href="#"className="hover:text-indigo-500 transition-colors"><FiLinkedin className="w-5 h-5"/></a>
 </div>
 </div>

 {/* Links */}
 <div>
 <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
 <ul className="space-y-2 text-sm text-slate-500">
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Features</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Pricing</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Security</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Roadmap</a></li>
 </ul>
 </div>

 <div>
 <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
 <ul className="space-y-2 text-sm text-slate-500">
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Help Center</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Blog</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">API Docs</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Community</a></li>
 </ul>
 </div>

 <div>
 <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
 <ul className="space-y-2 text-sm text-slate-500">
 <li><a href="#"className="hover:text-indigo-500 transition-colors">About Us</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Careers</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Privacy Policy</a></li>
 <li><a href="#"className="hover:text-indigo-500 transition-colors">Terms of Service</a></li>
 </ul>
 </div>
 </div>
 
 <div className="w-full max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
 <p className="text-sm text-slate-500">
 © {new Date().getFullYear()} FinanceSync Inc. All rights reserved.
 </p>
 </div>
 </footer>
 );
};

export default LandingFooter;
