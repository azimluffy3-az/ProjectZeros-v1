import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Award, Rocket, Briefcase } from 'lucide-react';
import { Logo } from '@/components/logo';
import type { LucideIcon } from 'lucide-react';

const roles: { name: string; description: string; href: string; icon: LucideIcon }[] = [
  {
    name: 'Orchestrator',
    description: 'Oversee the program and manage tasks.',
    href: '/orchestrator/dashboard',
    icon: Briefcase,
  },
  {
    name: 'Operator',
    description: 'Collect and manage submission scores.',
    href: '/operator/dashboard',
    icon: Users,
  },
  {
    name: 'Scorer',
    description: 'Evaluate apprentice deliverables.',
    href: '/scorer/dashboard',
    icon: Award,
  },
  {
    name: 'Apprentice',
    description: 'View tasks and submit your work.',
    href: '/apprentice/dashboard',
    icon: Rocket,
  },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="mb-8">
            <Link href="/">
                <Logo />
            </Link>
        </div>
      <div className="w-full max-w-4xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Choose Your Role
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Select your role to login to the Zeros Journey platform.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {roles.map((role) => (
            <Card key={role.name} className="group transform transition-transform duration-300 hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <role.icon className="h-8 w-8" />
                </div>
                <CardTitle>{role.name}</CardTitle>
                <CardDescription>{role.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full bg-gradient-to-r from-accent to-purple-600 text-accent-foreground hover:opacity-90 transition-opacity">
                  <Link href={role.href}>Login as {role.name}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
