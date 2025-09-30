
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Users, Briefcase, Award, Rocket, FileText } from 'lucide-react';
import { Logo } from '@/components/logo';

function MainNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-background via-purple-50 to-indigo-100">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Welcome to Zeros Journey
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-6">
          A launchpad for ambitious tech talent. We provide the structure, you bring the drive.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="bg-gradient-to-r from-accent to-purple-600 text-accent-foreground hover:opacity-90 transition-opacity" asChild>
            <Link href="#playbook">Begin Your Journey</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProgramPlaybook() {
  const objectives = [
    "Foster a culture of continuous learning and growth.",
    "Provide hands-on experience with real-world projects.",
    "Develop professional and technical skills in apprentices.",
    "Create a structured pathway for talent development.",
  ];

  return (
    <section id="playbook" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Program Playbook</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Program Overview</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              The ZEROS program is an intensive apprenticeship designed to cultivate top-tier talent. This platform provides a comprehensive, modular solution to manage every aspect of the journey, from onboarding to deliverable scoring.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2 mt-12">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Rocket className="w-6 h-6 text-accent"/>
                        Program Objectives
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {objectives.map((obj, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                                <span>{obj}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Briefcase className="w-6 h-6 text-accent"/>
                        Program Design
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <p>The program is structured into distinct modules, each with specific learning goals and deliverables. Apprentices progress through these modules, receiving continuous feedback and evaluation. </p>
                    <p>Our platform automates task assignment, submission, and scoring, ensuring a seamless and efficient experience for all participants.</p>
                </CardContent>
            </Card>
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


function RolesSection() {
    const roles = [
    {
      icon: Briefcase,
      name: "Program Orchestrator",
      description: "Oversees the entire program, creates tasks, makes announcements, and gains AI-driven insights into apprentice performance."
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
                    Each role is critical to the success of the ZEROS program. Our platform provides tailored tools and views for every stakeholder.
                </p>
            </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => (
                <Card key={index} className="transform hover:-translate-y-2 transition-transform duration-300">
                    <CardHeader className="flex flex-col items-center text-center">
                        <div className="p-3 rounded-full bg-accent/10 mb-4">
                            <role.icon className="h-8 w-8 text-accent" />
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
