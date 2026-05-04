
"use client"

import React from 'react';
import { usePathname } from 'next/navigation';
import { courses } from '@/data/courses';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton = () => {
  const pathname = usePathname();
  
  // Try to find if we are on a course page
  const courseSlug = pathname.startsWith('/course/') ? pathname.split('/').pop() : null;
  const currentCourse = courses.find(c => c.slug === courseSlug);
  
  const phoneNumber = "919876543210";
  const baseMessage = currentCourse 
    ? `Hi! I am interested in the ${currentCourse.name} course at Unnati Development and Training Center. Could you please provide more details?`
    : "Hi! I am interested in DevOps and Cloud training at Unnati Development and Training Center.";
    
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(baseMessage)}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center animate-bounce-slow"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={28} fill="currentColor" />
      <span className="absolute -top-2 -left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full border-2 border-background">
        Online
      </span>
      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>
    </a>
  );
};
