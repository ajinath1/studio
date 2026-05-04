
"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { courses } from '@/data/courses';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Terminal, 
  Cloud, 
  ShieldCheck, 
  Cpu, 
  Settings, 
  BrainCircuit,
  GraduationCap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const courseIcons: Record<string, React.ElementType> = {
  'cla-rhcsa': Terminal,
  'kucl-devops': Settings,
  'cks': ShieldCheck,
  'cca-cka': Cloud,
  'ansible-terraform': Cpu,
  'mlops': BrainCircuit,
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const logo = PlaceHolderImages.find(img => img.id === 'unnati-logo');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <Link 
      href={href} 
      className={cn(
        "text-sm font-medium transition-colors hover:text-primary",
        pathname === href ? "text-primary" : "text-foreground/80"
      )}
      onClick={() => setIsOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 border-b",
      scrolled ? "bg-background/80 backdrop-blur-lg border-white/10 py-3" : "bg-transparent border-transparent py-5"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          {logo ? (
            <Image 
              src={logo.imageUrl}
              alt={logo.description}
              width={200}
              height={50}
              className="h-10 w-auto grayscale brightness-200"
              data-ai-hint={logo.imageHint}
            />
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center blue-glow">
                <GraduationCap className="text-primary-foreground" size={24} />
              </div>
              <span className="text-xl font-headline font-bold text-white group-hover:text-primary transition-colors">
                Unnati <span className="text-primary">Development & Training Center</span>
              </span>
            </div>
          )}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="/">Home</NavLink>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary outline-none">
              Courses <ChevronDown size={16} />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-card border-white/10 w-64 p-2">
              {courses.map((course) => {
                const Icon = courseIcons[course.slug] || Terminal;
                return (
                  <DropdownMenuItem key={course.slug} asChild>
                    <Link 
                      href={`/course/${course.slug}`}
                      className="flex items-center gap-3 p-3 rounded-md hover:bg-white/5 cursor-pointer"
                    >
                      <Icon className="text-primary" size={18} />
                      <span className="text-sm">{course.name}</span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <NavLink href="/#contact">Contact</NavLink>
          <Button asChild size="sm">
            <Link href="/#courses">Enroll Now</Link>
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <NavLink href="/">Home</NavLink>
          <div className="py-2 flex flex-col gap-2">
            <span className="text-xs font-bold uppercase text-muted-foreground px-1">Our Courses</span>
            {courses.map((course) => (
              <NavLink key={course.slug} href={`/course/${course.slug}`}>
                {course.name}
              </NavLink>
            ))}
          </div>
          <NavLink href="/#contact">Contact</NavLink>
          <Button asChild className="w-full">
            <Link href="/#courses" onClick={() => setIsOpen(false)}>View Courses</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};
