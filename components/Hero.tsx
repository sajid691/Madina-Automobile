import React from 'react';
import { Phone, MapPin, Star, Clock, Car } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-slate-900 text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/mechanic_workshop/1920/1080" 
          alt="Mechanic working on car in Uri"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40 flex flex-col items-center text-center">
        
        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-6 animate-fade-in-up">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-yellow-500 text-slate-900">
            <Star className="w-3 h-3 mr-1 fill-current" /> 5.0 Rated
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-500 text-white">
            <Clock className="w-3 h-3 mr-1" /> Open 24 Hours
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-500 text-white">
            <Car className="w-3 h-3 mr-1" /> All Vehicles Supported
          </span>
        </div>

        {/* Headlines */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          Trusted 24/7 Automobile <span className="text-red-500">Repair in Uri</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl font-light">
          Fast • Honest • Reliable Car & Bike Repair Services in Salamabad
        </h2>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href={`tel:${BUSINESS_DETAILS.phone}`}
            className="flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-md text-white bg-red-600 hover:bg-red-700 md:py-4 md:text-xl md:px-10 transition-transform hover:scale-105 shadow-lg"
          >
            <Phone className="w-6 h-6 mr-2" />
            Call Now
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center px-8 py-4 border border-white/20 backdrop-blur-sm text-lg font-bold rounded-md text-white bg-white/10 hover:bg-white/20 md:py-4 md:text-xl md:px-10 transition-transform hover:scale-105"
          >
            <MapPin className="w-6 h-6 mr-2" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;