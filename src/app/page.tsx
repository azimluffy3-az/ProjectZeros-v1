
'use client';
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CircleCheckBig, Briefcase, Award, Rocket, FileText, Users, ShieldBan, ShieldCheck, Repeat } from 'lucide-react';
import { Logo } from '@/components/logo';
import { HeroSection } from '@/components/landing/hero-section';
import { ThemeToggle } from '@/components/theme-toggle';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';


function MainNav() {
  return (
    <header className="sticky top-0 z-50 w-full glassy">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}



function ProgramPlaybook() {
  const journeyStages = [
    { stage: "Not Aware", state: "Unfamiliar with the skill", intent: "Introduce with clarity", action: "Use stories, relatable examples, and foundational content" },
    { stage: "Introduced", state: "Conceptual understanding", intent: "Build curiosity", action: "Practice atomic skill units through short, frequent exercises" },
    { stage: "Don’t Like (Hustle Bridge)", state: "Faces resistance", intent: "Build resilience", action: "Strengthen fundamentals through repetition and reflection" },
    { stage: "Like", state: "Finds flow and enjoyment", intent: "Create lifestyle integration", action: "Make it a daily habit; express through social media, projects, and outputs" },
    { stage: "Proud", state: "Gains confidence", intent: "Reinforce growth", action: "Replicate real deliverables; seek validation and feedback" },
    { stage: "Mastery", state: "Appears effortless", intent: "Sustain rhythm", action: "Repeat the above cycle with structure and intent — mastery is rhythm with purpose" },
  ];

  const tenets = [
      { id: 1, title: "Planning is the Gamechanger", description: "Structure is strength. Every great outcome starts with a clear, deliberate plan." },
      { id: 2, title: "Dignity of Work", description: "Every task matters — excellence is built through respect for the smallest actions." },
      { id: 3, title: "Vulnerability to Say “I Don’t Know”", description: "True learning begins when we acknowledge our blind spots." },
      { id: 4, title: "Humility to Ask for Help", description: "Growth thrives on curiosity and collaboration — not ego." }
  ];
  
  const nonTolerables = [
      { behavior: "Misbehavior", reason: "Breaks trust and respect across the ecosystem." },
      { behavior: "Dishonesty", reason: "Erodes credibility and corrupts the spirit of growth." },
      { behavior: "“Full Cup” Mindset", reason: "Stops curiosity — a full cup cannot be refilled." }
  ]

  const operatingRhythm = [
      { step: "Task Assignment", description: "Apprentices receive a structured challenge or mission." },
      { step: "Planning Phase", description: "Outline approach, identify unknowns, clarify doubts." },
      { step: "Execution Window", description: "Deliver with focus, consistency, and self-accountability." },
      { step: "Scoring Phase", description: "Operator collects; Scorer evaluates and provides insights." },
      { step: "Reflection & Feedback", description: "Apprentice reviews scores and integrates learnings." },
      { step: "Reset & Repeat", description: "Begin the next cycle with improved rhythm and intent." },
  ];

  const cultureCode = [
    { item: "Consistency", description: "showing up even when motivation fades." },
    { item: "Clarity", description: "knowing why you’re doing what you’re doing." },
    { item: "Community", description: "lifting others as you rise." },
  ];

  return (
    <section id="playbook" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6 space-y-24">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Program Playbook</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">The ZEROS: Journey to Become One</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A transformative journey to build Decision Scientists with extraordinary Focus, Strength, and Rhythm.
            </p>
          </div>
        </div>

        {/* Program Overview & Objective */}
        <div className="space-y-12">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h3 className="text-2xl font-bold tracking-tight">1. Program Overview</h3>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Purpose & Philosophy</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-base mb-1">Purpose</h4>
                            <p className="text-muted-foreground">To build a community of Decision Scientists who demonstrate exceptional Focus, Strength, and Rhythm — not just as professionals, but as disciplined learners and thinkers who bring intent and structure to every challenge.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-base mb-1">Philosophy</h4>
                            <p className="text-muted-foreground">The ZEROS is a regime of rhythm, designed to turn curiosity into capability and chaos into clarity. Each cycle within the program reinforces structure, intent, and learning through repeated practice and reflection.</p>
                             <blockquote className="mt-4 border-l-2 pl-4 italic text-muted-foreground">“Becoming a ZERO is not about being nothing — it’s about becoming whole.”</blockquote>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Program Objective</CardTitle>
                        <CardDescription>The program aims to shape individuals who operate with discipline, humility, and continuous curiosity.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="flex items-start gap-3"><CircleCheckBig className="h-5 w-5 mt-0.5 shrink-0 text-primary"/><span><span className="font-semibold">Build Focus:</span> Train the mind to concentrate deeply and eliminate distractions.</span></p>
                        <p className="flex items-start gap-3"><CircleCheckBig className="h-5 w-5 mt-0.5 shrink-0 text-primary"/><span><span className="font-semibold">Build Strength:</span> Strengthen the analytical muscle through deliberate, repeated practice.</span></p>
                        <p className="flex items-start gap-3"><CircleCheckBig className="h-5 w-5 mt-0.5 shrink-0 text-primary"/><span><span className="font-semibold">Build Rhythm:</span> Ingrain habits of consistency, discipline, and planning.</span></p>
                    </CardContent>
                </Card>
            </div>
        </div>

        {/* Program Design */}
         <div className="space-y-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h3 className="text-2xl font-bold tracking-tight">2. Program Design: The Journey to Become One</h3>
            </div>
            <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/6">Stage</TableHead>
                      <TableHead className="w-1/4">State of Learner</TableHead>
                      <TableHead className="w-1/4">Design Intent</TableHead>
                      <TableHead>Learning Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {journeyStages.map((item) => (
                      <TableRow key={item.stage}>
                        <TableCell className="font-medium">{item.stage}</TableCell>
                        <TableCell>{item.state}</TableCell>
                        <TableCell>{item.intent}</TableCell>
                        <TableCell>{item.action}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
            </Card>
             <p className="text-center text-sm text-muted-foreground italic">Note: Mastery is not a destination — it’s repeated rhythm executed with structure and humility.</p>
        </div>
        
         {/* Program Tenets */}
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                 <h3 className="text-2xl font-bold tracking-tight">3. Program Tenets</h3>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-6 w-6 text-green-500" /> Core Tenets</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {tenets.map(tenet => (
                            <div key={tenet.id} className="flex items-start gap-3">
                                <span className="font-bold text-lg text-primary">{tenet.id}.</span>
                                <div>
                                    <p className="font-semibold">{tenet.title}</p>
                                    <p className="text-sm text-muted-foreground">{tenet.description}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShieldBan className="h-6 w-6 text-destructive" /> Non-Tolerables</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Behavior</TableHead>
                                    <TableHead>Why It’s Non-Negotiable</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {nonTolerables.map((item) => (
                                <TableRow key={item.behavior}>
                                    <TableCell className="font-medium">{item.behavior}</TableCell>
                                    <TableCell>{item.reason}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>

        {/* Operating Rhythm */}
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h3 className="text-2xl font-bold tracking-tight">4. Operating Rhythm: The ZERO Cycle</h3>
            </div>
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {operatingRhythm.map((item, index) => (
                        <React.Fragment key={item.step}>
                            {/* Content Card */}
                            <div className={cn(
                                "relative",
                                index % 2 === 0 ? "md:text-right" : "md:text-left"
                            )}>
                                <div className="md:absolute top-1/2 -translate-y-1/2 hidden md:block" style={index % 2 === 0 ? { right: 'calc(100% + 1.5rem)' } : { left: 'calc(100% + 1.5rem)' }}>
                                    <div className="bg-background p-2 rounded-full border">
                                        <Repeat className="h-5 w-5 text-primary" />
                                    </div>
                                </div>
                                <Card className="text-left">
                                    <CardHeader>
                                        <CardTitle className="text-base">{index + 1}. {item.step}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </CardContent>
                                </Card>
                            </div>
                            {/* Empty div for spacing on the other side */}
                            <div className="hidden md:block"></div>
                        </React.Fragment>
                    ))}
                </div>
            </div>
             <p className="text-center text-sm text-muted-foreground italic pt-4">Each iteration strengthens focus, rhythm, and humility — the marks of a true ZERO.</p>
        </div>

        {/* Culture Code */}
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h3 className="text-2xl font-bold tracking-tight">5. Culture Code</h3>
            </div>
             <Card className="max-w-3xl mx-auto">
                <CardContent className="p-8">
                    <blockquote className="text-center text-lg italic text-foreground mb-8">“Discipline over Desire. Structure over Speed. Humility over Hype.”</blockquote>
                    <ul className="space-y-4 text-center md:text-left">
                        {cultureCode.map(item => (
                            <li key={item.item} className="flex flex-col md:flex-row items-center">
                                <span className="font-semibold text-primary md:w-28 md:text-right md:mr-4">{item.item}:</span>
                                <span className="text-muted-foreground">{item.description}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-center text-sm text-muted-foreground mt-8 italic">Becoming a ZERO means mastering intent, not just output. It’s a rhythm of learning, doing, reflecting, and repeating — with purpose.</p>
                </CardContent>
            </Card>
        </div>

         {/* Evolution */}
        <div className="text-center space-y-4">
             <h3 className="text-2xl font-bold tracking-tight">6. Reflection & Continuous Evolution</h3>
            <p className="max-w-3xl mx-auto text-muted-foreground">
                The ZEROS is a living system — it evolves with every cycle as apprentices share learnings, scorers and operators refine the structure, and the orchestrator tunes the ecosystem to keep the rhythm alive. This evolution ensures that The ZEROS never becomes static; it remains in motion, just like growth itself.
            </p>
        </div>


      </div>
    </section>
  );
}



function RolesSection() {
    const roles = [
    {
      icon: Briefcase,
      name: "Program Orchestrator",
      description: "Oversees the entire program, creates tasks, and makes announcements to monitor apprentice performance."
    },
    {
      icon: Users,
      name: "Program Operator",
      description: "Manages the operational aspects, primarily collecting and aggregating scores from the scorers to ensure data integrity."
    },
    {
      icon: Award,
      name: "Scorer",
      description: "Evaluates apprentice submissions based on a comprehensive set of metrics, providing crucial feedback for growth."
    },
    {
      icon: Rocket,
      name: "Apprentice Zero",
      description: "The heart of the program. Receives tasks, submits deliverables, and embarks on a journey of accelerated learning and skill development."
    }
  ];

  return (
    <section id="roles" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Roles &amp; Responsibilities</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Meet the Stakeholders</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Each role is critical to the success of the ZEROS program, with unique responsibilities that contribute to our shared goals.
                </p>
            </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => (
                <Card key={index} className="transform hover:-translate-y-2 transition-transform duration-300 bg-card/50">
                    <CardHeader className="flex flex-col items-center text-center">
                        <div className="p-3 rounded-full bg-primary/10 mb-4 border border-primary/20">
                            <role.icon className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>{role.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center text-sm text-muted-foreground">
                        <p>{role.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}

function OnboardingSection() {
  return (
    <section id="onboarding" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Onboarding</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Start Your Journey</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Ready to take the first step? Complete the onboarding module to declare your intent and officially join the ZEROS program.
            </p>
          </div>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/onboarding">
                <FileText className="mr-2 h-5 w-5" />
                Start Onboarding
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNav />
      <main className="flex-1">
        <HeroSection />
        <ProgramPlaybook />
        <RolesSection />
        <OnboardingSection />
      </main>
      <footer className="bg-primary text-primary-foreground py-6">
          <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center">
              <Logo />
              <p className="text-sm text-primary-foreground/80 mt-4 md:mt-0">
                  © {new Date().getFullYear()} Zeros Journey. All rights reserved.
              </p>
          </div>
      </footer>
    </div>
  );
}
