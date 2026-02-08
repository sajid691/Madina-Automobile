import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${BUSINESS_DETAILS.phone.replace('+', '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:bg-green-600 transition-colors animate-bounce-slow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </a>

      {/* Call Button */}
      <a
        href={`tel:${BUSINESS_DETAILS.phone}`}
        className="flex items-center justify-center w-14 h-14 bg-red-600 rounded-full shadow-lg hover:bg-red-700 transition-colors"
        aria-label="Call Now"
      >
        <Phone className="w-7 h-7 text-white" />
      </a>
    </div>
  );
};

export default FloatingActions;