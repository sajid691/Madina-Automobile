import React from 'react';
import { Wrench } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
             <Wrench className="h-6 w-6 text-red-600" />
             <span className="text-xl font-bold text-white uppercase tracking-wider">{BUSINESS_DETAILS.name}</span>
          </div>
          <div className="text-sm">
             &copy; {new Date().getFullYear()} {BUSINESS_DETAILS.name}. All rights reserved.
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between text-xs text-slate-500">
           <p className="mb-2 md:mb-0">
             Car mechanic in Uri • 24 hour automobile repair Uri • Best mechanic in Salamabad
           </p>
           <p>
             Designed for Local Business Excellence
           </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;