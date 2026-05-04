import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, GraduationCap } from 'lucide-react';
import { courses } from '@/data/courses';

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg flex items-center justify-center shadow-lg">
                <img src="/logo.png" alt="Unnati Logo" className="h-8 w-auto" />
              </div>
              <span className="text-lg font-headline font-bold text-white">
                Unnati <span className="text-primary">Development & Training Center</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering the next generation of DevOps, Cloud, and AI professionals with world-class training and practical experience.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary text-sm transition-colors">Home</Link></li>
              <li><Link href="/#courses" className="text-muted-foreground hover:text-primary text-sm transition-colors">Courses</Link></li>
              <li><Link href="/#about" className="text-muted-foreground hover:text-primary text-sm transition-colors">Why Choose Us</Link></li>
              <li><Link href="/admin" className="text-muted-foreground hover:text-primary text-sm transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-headline font-semibold text-white mb-6">Our Courses</h4>
            <ul className="space-y-4">
              {courses.slice(0, 4).map(course => (
                <li key={course.slug}>
                  <Link href={`/course/${course.slug}`} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-headline font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-muted-foreground">
                <MapPin className="text-primary shrink-0" size={18} />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Plot+No+60+Shiv+Sawali+CIDCO+Chhatrapati+Sambhajinagar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Plot No 60, 2nd Floor, Shiv-Sawali, N-7, CIDCO MHADA R-28, Opp. Baliram Patil High School, Chhatrapati Sambhajinagar, Maharashtra 431003
                </a>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Phone className="text-primary shrink-0" size={18} />
                <a href="tel:+919028451002" className="hover:text-primary transition-colors">
                  +91 9028451002
                </a>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Mail className="text-primary shrink-0" size={18} />
                <a href="mailto:admissions@unnaticloud.com" className="hover:text-primary transition-colors">
                  admissions@unnaticloud.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Unnati Development and Training Center. All rights reserved. Made for aspiring IT professionals.
          </p>
        </div>
      </div>
    </footer>
  );
};