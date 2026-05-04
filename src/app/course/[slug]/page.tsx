
import React from 'react';
import { notFound } from 'next/navigation';
import { courses } from '@/data/courses';
import { LeadForm } from '@/components/LeadForm';
import { 
  Clock, 
  BarChart, 
  CheckCircle2, 
  Layers, 
  Terminal, 
  Users, 
  ChevronRight, 
  BookOpen,
  Award,
  CircleHelp
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="pb-24">
      {/* Course Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30 py-1 px-4">{course.category}</Badge>
              <h1 className="text-4xl lg:text-6xl font-headline font-bold">{course.title}</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {course.subtitle}
              </p>
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-primary" />
                  <span className="text-sm font-medium">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart size={20} className="text-secondary" />
                  <span className="text-sm font-medium">{course.level} Level</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={20} className="text-primary" />
                  <span className="text-sm font-medium">Limited Batch Size</span>
                </div>
              </div>
            </div>
            <div className="lg:pl-12">
              <div className="bg-card p-8 rounded-3xl border border-white/10 shadow-2xl sticky top-32">
                <h3 className="text-2xl font-headline font-bold mb-2">Enroll in this Program</h3>
                <p className="text-sm text-muted-foreground mb-8">Get full curriculum and demo session details.</p>
                <LeadForm courseName={course.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <div className="container mx-auto px-4 mt-20">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-20">
            {/* Overview */}
            <section>
              <h2 className="text-3xl font-headline font-bold mb-6">Course Overview</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </div>
            </section>

            {/* Learning Points */}
            <section className="bg-white/5 p-8 lg:p-12 rounded-3xl border border-white/5">
              <h2 className="text-2xl font-headline font-bold mb-8 flex items-center gap-3">
                <BookOpen className="text-primary" /> What You Will Learn
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {course.learningPoints.map((point, idx) => (
                  <div key={point} className="flex gap-3">
                    <CheckCircle2 className="text-secondary shrink-0" size={20} />
                    <span className="text-muted-foreground font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Practical & Projects */}
            <section>
              <h2 className="text-3xl font-headline font-bold mb-6">Practical Training</h2>
              <p className="text-muted-foreground mb-8">At Unnati, we believe in 'Learning by Doing'. This course includes multiple real-world scenarios and capstone projects.</p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 bg-card rounded-2xl border border-white/5">
                  <Terminal size={24} className="text-primary mb-4" />
                  <h4 className="font-bold mb-2">Live Cloud Labs</h4>
                  <p className="text-sm text-muted-foreground">Get your hands on actual cloud consoles and terminals. No simulations.</p>
                </div>
                <div className="p-6 bg-card rounded-2xl border border-white/5">
                  <Layers size={24} className="text-secondary mb-4" />
                  <h4 className="font-bold mb-2">Capstone Project</h4>
                  <p className="text-sm text-muted-foreground">Build a complete infrastructure pipeline from scratch as your final project.</p>
                </div>
              </div>
            </section>

            {/* Outcomes */}
            <section>
               <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
                 <Award className="text-primary" /> Career Outcomes
               </h2>
               <div className="flex flex-wrap gap-4">
                 {course.outcomes.map((outcome, idx) => (
                   <div key={outcome} className="bg-primary/5 border border-primary/20 py-3 px-6 rounded-full text-sm font-semibold text-primary">
                     {outcome}
                   </div>
                 ))}
               </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-3xl font-headline font-bold mb-8 flex items-center gap-3">
                <CircleHelp className="text-primary" /> Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {course.faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-white/5 px-4 rounded-xl mb-4 bg-card/50">
                    <AccordionTrigger className="text-left font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h4 className="text-xl font-headline font-bold">Prerequisites</h4>
              <div className="space-y-3">
                {course.prerequisites.map((item, idx) => (
                  <div key={item} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xl font-headline font-bold">Who Should Join?</h4>
              <div className="space-y-3">
                {course.whoShouldJoin.map((item, idx) => (
                  <div key={item} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-[#52A8FF]/20 to-[#26D0DB]/20 rounded-3xl border border-white/10 text-center">
              <h4 className="text-lg font-bold mb-2">Need a Roadmap?</h4>
              <p className="text-xs text-muted-foreground mb-6">Download our comprehensive Career Guide for {course.name}.</p>
              <Button size="sm" className="w-full font-bold">Download PDF</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
