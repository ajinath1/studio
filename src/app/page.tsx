
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { courses } from '@/data/courses';
import { 
  Rocket, 
  ChevronRight, 
  Terminal, 
  ShieldCheck, 
  Cloud, 
  Settings, 
  BrainCircuit, 
  Zap, 
  Award, 
  Users 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LeadForm } from '@/components/LeadForm';

const courseIcons: Record<string, React.ElementType> = {
  'cla-rhcsa': Terminal,
  'kucl-devops': Settings,
  'cks': ShieldCheck,
  'cca-cka': Cloud,
  'ansible-terraform': Zap,
  'mlops': BrainCircuit,
};

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]" />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <Badge className="bg-primary/10 text-primary border-primary/20 py-1.5 px-4 animate-in fade-in duration-700">
                New: MLOps Certification Program 🚀
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-headline font-bold leading-tight">
                Start Your Career in <br />
                <span className="text-gradient">DevOps, Cloud & AI</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Join India's most practical IT training institute. Master industry-standard tools and technologies with certified experts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="h-14 px-8 text-md font-bold blue-glow" asChild>
                  <Link href="#courses">View All Courses</Link>
                </Button>
                <Button variant="outline" size="lg" className="h-14 px-8 text-md font-bold" asChild>
                  <Link href="#contact">Book Free Demo</Link>
                </Button>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold">5000+</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">Students Placed</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">Global Certifications</div>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block animate-in fade-in zoom-in duration-1000">
               <div className="relative z-10 p-4 bg-card/30 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                 <Image 
                   src="https://picsum.photos/seed/tech/800/600" 
                   alt="Modern DevOps Lab" 
                   width={800} 
                   height={600} 
                   className="rounded-2xl"
                   data-ai-hint="DevOps servers"
                 />
                 <div className="absolute top-8 right-8 bg-background/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl">
                   <div className="flex items-center gap-3">
                     <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                     <span className="text-sm font-semibold">Live Training Session</span>
                   </div>
                 </div>
               </div>
               <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-2xl shadow-2xl blue-glow">
                 <Rocket className="text-primary-foreground" size={32} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="bg-card/30 py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4">Your Career Roadmap</h2>
            <p className="text-muted-foreground">Follow our step-by-step path to becoming an IT infrastructure expert.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              { step: 1, name: "CLA / RHCSA", desc: "Foundation" },
              { step: 2, name: "CCA + CKA", desc: "Orchestration" },
              { step: 3, name: "Ansible + Terraform", desc: "Automation" },
              { step: 4, name: "KuCL 2.3", desc: "Full DevOps" },
              { step: 5, name: "CKS / MLOps", desc: "Specialization" }
            ].map((item, idx) => (
              <div key={item.step} className="relative group text-center p-6 bg-background rounded-2xl border border-white/5 hover:border-primary/50 transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <span className="text-primary font-bold group-hover:text-primary-foreground">{item.step}</span>
                </div>
                <h3 className="font-headline font-semibold mb-1">{item.name}</h3>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">{item.desc}</p>
                {idx < 4 && <ChevronRight className="absolute -right-4 top-1/2 -translate-y-1/2 hidden md:block text-muted-foreground/30" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Cards */}
      <section id="courses" className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4">Our Featured Programs</h2>
          <p className="text-muted-foreground">Industry-aligned curriculum designed to get you hired.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const Icon = courseIcons[course.slug] || Terminal;
            return (
              <div key={course.slug} className="group relative bg-card p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-all flex flex-col h-full shadow-lg">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-headline font-bold mb-3">{course.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-grow">{course.shortDesc}</p>
                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Level:</span>
                    <Badge variant="secondary" className="font-normal">{course.level}</Badge>
                  </div>
                </div>
                <Button variant="link" className="mt-6 p-0 h-auto self-start text-primary group-hover:translate-x-1 transition-transform" asChild>
                  <Link href={`/course/${course.slug}`}>Learn More <ChevronRight size={16} /></Link>
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary/5 py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4">Why Unnati Development Center?</h2>
                <p className="text-muted-foreground">We provide more than just certificates; we provide careers.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center shadow-lg">
                    <Users className="text-primary" size={24} />
                  </div>
                  <h4 className="font-headline font-bold">Placement Support</h4>
                  <p className="text-sm text-muted-foreground">Dedicated team to help you with resume building and mock interviews.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center shadow-lg">
                    <Settings className="text-secondary" size={24} />
                  </div>
                  <h4 className="font-headline font-bold">Real Cloud Labs</h4>
                  <p className="text-sm text-muted-foreground">Hands-on access to AWS, Azure, and Google Cloud environments.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center shadow-lg">
                    <Award className="text-primary" size={24} />
                  </div>
                  <h4 className="font-headline font-bold">Certified Trainers</h4>
                  <p className="text-sm text-muted-foreground">Learn from experts who work at top-tier MNCs and FAANG companies.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center shadow-lg">
                    <Rocket className="text-secondary" size={24} />
                  </div>
                  <h4 className="font-headline font-bold">Global Certs</h4>
                  <p className="text-sm text-muted-foreground">Our curriculum is aligned with Red Hat, CNCF, and HashiCorp exams.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Image src="https://picsum.photos/seed/lab1/400/500" alt="Students learning" width={400} height={500} className="rounded-2xl shadow-2xl" data-ai-hint="IT classroom" />
                <Image src="https://picsum.photos/seed/lab2/400/500" alt="Server rack" width={400} height={500} className="rounded-2xl shadow-2xl mt-12" data-ai-hint="data center" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold mb-4">Success Stories</h2>
          <p className="text-muted-foreground">Join thousands of our alumni working at top companies.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Rahul Sharma", role: "DevOps Engineer at Amazon", quote: "The hands-on labs at Unnati were the key. I wasn't just reading; I was building." },
            { name: "Anita Singh", role: "Cloud Architect at TCS", quote: "The RHCSA course laid a solid foundation that helped me transition from a dev role to cloud." },
            { name: "David James", role: "SRE at Google", quote: "CKS and Kubernetes training here is top-notch. Highly recommended for advanced professionals." }
          ].map((t, idx) => (
            <div key={idx} className="bg-card p-8 rounded-2xl border border-white/5 relative shadow-lg">
              <p className="text-lg italic mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full" />
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA / Contact */}
      <section id="contact" className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-primary/20 to-secondary/10 p-8 lg:p-16 rounded-[2.5rem] border border-white/10 relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-headline font-bold">Ready to Start Your <br /><span className="text-gradient">Tech Journey?</span></h2>
              <p className="text-muted-foreground text-lg">
                Join our next batch starting next Monday. Fill out the form to book a free counseling session and get the complete roadmap.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"><ChevronRight size={12} className="text-white" /></div>
                  <span>100% Practical Training</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"><ChevronRight size={12} className="text-white" /></div>
                  <span>Job Assistance Guarantee</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"><ChevronRight size={12} className="text-white" /></div>
                  <span>Lifetime Access to Course Content</span>
                </div>
              </div>
            </div>
            <div className="bg-card p-8 rounded-3xl border border-white/10 shadow-2xl">
              <h3 className="text-2xl font-headline font-bold mb-8">Get In Touch</h3>
              <LeadForm courseName="General Counseling" />
            </div>
          </div>
          {/* Background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
        </div>
      </section>
    </div>
  );
}
