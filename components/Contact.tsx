import React from 'react';
import { Phone, MapPin, Clock, Navigation } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info & Form */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Get In Touch</h2>
            <p className="text-slate-600 mb-8">
              Need urgent roadside assistance or looking to book a service? 
              Call us directly or visit our garage in Salamabad.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start">
                <div className="bg-red-100 p-3 rounded-lg mr-4">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Phone</h3>
                  <a href={`tel:${BUSINESS_DETAILS.phone}`} className="text-slate-600 hover:text-red-600 transition-colors block text-lg">
                    {BUSINESS_DETAILS.phoneDisplay}
                  </a>
                  <span className="text-xs text-green-600 font-semibold">24/7 Available</span>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-red-100 p-3 rounded-lg mr-4">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Address</h3>
                  <p className="text-slate-600">
                    {BUSINESS_DETAILS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-red-100 p-3 rounded-lg mr-4">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Operating Hours</h3>
                  <p className="text-slate-600 font-medium">Open 24 Hours</p>
                  <p className="text-slate-500 text-sm">Monday - Sunday</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
               <a 
                href={`tel:${BUSINESS_DETAILS.phone}`}
                className="flex-1 bg-red-600 text-white text-center py-3 px-4 rounded-lg font-bold hover:bg-red-700 transition-colors"
               >
                 Call Now
               </a>
               <a 
                href={BUSINESS_DETAILS.mapUrl} // In a real app, this would be a direct directions link
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-slate-900 text-white text-center py-3 px-4 rounded-lg font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
               >
                 <Navigation className="w-4 h-4" />
                 Get Directions
               </a>
            </div>
          </div>

          {/* Map */}
          <div className="h-96 lg:h-auto bg-slate-200 rounded-xl overflow-hidden shadow-lg relative">
             <iframe 
               src={BUSINESS_DETAILS.mapUrl} 
               width="100%" 
               height="100%" 
               style={{border:0}} 
               allowFullScreen={true} 
               loading="lazy" 
               title="Madina Automobile Location"
               className="absolute inset-0 w-full h-full"
             ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;