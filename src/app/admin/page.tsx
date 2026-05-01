"use client"

import React, { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { collection, query, orderBy, onSnapshot, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { LogOut, Search, Trash2, Filter, LayoutDashboard, Sparkles, MessageSquare, Loader2 } from 'lucide-react';
import { generateCourseContent } from '@/ai/flows/generate-course-content-flow';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  status: string;
  timestamp: any;
}

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  // AI Content Generator State
  const [courseName, setCourseName] = useState('');
  const [keyDetails, setKeyDetails] = useState('');
  const [contentType, setContentType] = useState<'description' | 'learning_points' | 'marketing_blurb'>('description');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/admin/login');
      } else {
        setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "leads"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Lead[];
      setLeads(data);
      setFilteredLeads(data);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    let result = leads;
    if (search) {
      result = result.filter(lead => 
        lead.name.toLowerCase().includes(search.toLowerCase()) || 
        lead.phone.includes(search)
      );
    }
    if (courseFilter !== 'all') {
      result = result.filter(lead => lead.course === courseFilter);
    }
    setFilteredLeads(result);
  }, [search, courseFilter, leads]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "leads", id), { status: newStatus });
      toast({ title: "Status Updated", description: `Lead marked as ${newStatus}` });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Could not update status" });
    }
  };

  const deleteLead = async (id: string) => {
    if (confirm("Are you sure you want to delete this lead?")) {
      try {
        await deleteDoc(doc(db, "leads", id));
        toast({ title: "Lead Deleted" });
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Could not delete lead" });
      }
    }
  };

  const handleSignOut = () => {
    signOut(auth);
    router.push('/admin/login');
  };

  const handleGenerateContent = async () => {
    if (!courseName || !keyDetails) {
      toast({ variant: "destructive", title: "Missing Input", description: "Please enter a course name and key details." });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generateCourseContent({
        courseName,
        keyDetails,
        contentType
      });
      setGeneratedContent(result.generatedContent);
    } catch (error) {
      toast({ variant: "destructive", title: "AI Generation Failed", description: "Please try again later." });
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div>
            <h1 className="text-3xl font-headline font-bold flex items-center gap-3">
              <LayoutDashboard className="text-primary" /> Admin Dashboard
            </h1>
            <p className="text-muted-foreground">Welcome back, {user.email}</p>
          </div>
          <Button variant="outline" onClick={handleSignOut} className="flex items-center gap-2">
            <LogOut size={16} /> Sign Out
          </Button>
        </header>

        <Tabs defaultValue="leads" className="space-y-8">
          <TabsList className="bg-card border border-white/5">
            <TabsTrigger value="leads" className="gap-2"><MessageSquare size={16} /> Lead Management</TabsTrigger>
            <TabsTrigger value="ai-tools" className="gap-2"><Sparkles size={16} /> AI Content Tool</TabsTrigger>
          </TabsList>

          <TabsContent value="leads" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input 
                  placeholder="Search by name or phone..." 
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3">
                <Filter size={18} className="text-muted-foreground" />
                <Select value={courseFilter} onValueChange={setCourseFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="CLA / RHCSA">CLA / RHCSA</SelectItem>
                    <SelectItem value="KuCL 2.3 DevOps">KuCL 2.3 DevOps</SelectItem>
                    <SelectItem value="CKS">CKS</SelectItem>
                    <SelectItem value="CCA + CKA">CCA + CKA</SelectItem>
                    <SelectItem value="Ansible + Terraform">Ansible + Terraform</SelectItem>
                    <SelectItem value="MLOps">MLOps</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-end">
                 <Badge variant="outline" className="text-xs uppercase tracking-widest font-bold">Total: {filteredLeads.length} Leads</Badge>
              </div>
            </div>

            <div className="bg-card border border-white/5 rounded-xl overflow-hidden shadow-xl">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-white/5">
                    <TableHead>Date</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.length > 0 ? filteredLeads.map((lead) => (
                    <TableRow key={lead.id} className="border-white/5">
                      <TableCell className="text-xs text-muted-foreground">
                        {lead.timestamp?.toDate().toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-semibold">{lead.name}</TableCell>
                      <TableCell>
                        <div className="text-sm">{lead.email}</div>
                        <div className="text-xs text-muted-foreground">{lead.phone}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="font-normal">{lead.course}</Badge>
                      </TableCell>
                      <TableCell>
                        <Select value={lead.status} onValueChange={(val) => updateStatus(lead.id, val)}>
                          <SelectTrigger className="w-32 h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="contacted">Contacted</SelectItem>
                            <SelectItem value="enrolled">Enrolled</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => deleteLead(lead.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                        No leads found matching your criteria.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="ai-tools">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6 bg-card p-8 rounded-2xl border border-white/5">
                <h3 className="text-xl font-headline font-bold mb-4 flex items-center gap-2">
                  <Sparkles size={20} className="text-primary" /> Course Content Generator
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Course Name</label>
                    <Input 
                      placeholder="e.g. Advanced Kubernetes Security" 
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Key Details (Topics, Benefits)</label>
                    <textarea 
                      className="w-full h-32 bg-background border border-white/10 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter the main features or details of the course..."
                      value={keyDetails}
                      onChange={(e) => setKeyDetails(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Output Format</label>
                    <Select value={contentType} onValueChange={(val: any) => setContentType(val)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="description">Course Description</SelectItem>
                        <SelectItem value="learning_points">Learning Bullet Points</SelectItem>
                        <SelectItem value="marketing_blurb">Marketing Blurb</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button 
                    className="w-full h-12 font-bold gap-2" 
                    onClick={handleGenerateContent}
                    disabled={isGenerating}
                  >
                    {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                    Generate Content
                  </Button>
                </div>
              </div>

              <div className="bg-card p-8 rounded-2xl border border-white/5 min-h-[400px]">
                <h3 className="text-lg font-headline font-bold mb-4">Generated Preview</h3>
                {generatedContent ? (
                  <div className="prose prose-invert max-w-none text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
                    {generatedContent}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed border-white/5 rounded-xl">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                      <Sparkles size={24} />
                    </div>
                    <p>Enter course details and click generate to see AI magic here.</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}