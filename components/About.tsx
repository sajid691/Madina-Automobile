import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Image Side */}
          <div className="w-full md:w-1/2">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/auto_repair_garage/800/600" 
                alt="Madina Automobile Garage in Salamabad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/20"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Your Trusted Local Mechanic in Salamabad
            </h2>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              Madina Automobile is a trusted local mechanic service in Salamabad, Uri. Known for honest work, quick repairs, and 24-hour availability, we focus on customer satisfaction and long-term vehicle health.
            </p>
            <p className="text-lg text-slate-700 mb-8 leading-relaxed font-medium">
              Our goal is simple: keep your vehicle safe and running smoothly.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg text-center border border-slate-200">
                <span className="block text-3xl font-bold text-red-600 mb-1">100%</span>
                <span className="text-sm text-slate-600">Honest Pricing</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg text-center border border-slate-200">
                <span className="block text-3xl font-bold text-red-600 mb-1">24/7</span>
                <span className="text-sm text-slate-600">Emergency Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;