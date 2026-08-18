import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const WhatsAppButton: React.FC = () => {
  const { info } = useHospital();

  const msg = encodeURIComponent(
    `Hello Sridhar Multi Speciality Hospital, I would like to enquire about consultation / appointment.`
  );

  return (
    <a
      href={`https://wa.me/${info.whatsappRaw}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600"
      aria-label="Chat with hospital on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      <span className="font-medium text-sm pr-1">Chat on WhatsApp</span>
    </a>
  );
};
