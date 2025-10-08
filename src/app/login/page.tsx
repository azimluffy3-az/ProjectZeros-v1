
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import {
  Briefcase,
  Users,
  Award,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import type { Role } from '@/lib/types';

const roles: {
  name: Role;
  icon: React.ElementType;
  description: string;
}[] = [
  {
    name: 'Orchestrator',
    icon: Briefcase,
    description: 'Oversee and manage the program.',
  },
  {
    name: 'Operator',
    icon: Users,
    description: 'Manage submissions and scoring.',
  },
  {
    name: 'Scorer',
    icon: Award,
    description: 'Evaluate submissions.',
  },
  {
    name: 'Apprentice',
    icon: Rocket,
    description: 'Complete tasks and submit work.',
  },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-8 left-8">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <Card className="w-full max-w-md mt-20 sm:mt-0">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Choose Your Role</CardTitle>
          <CardDescription>
            Select your role to sign in to your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {roles.map((role) => (
            <Button
              key={role.name}
              variant="outline"
              className="h-auto w-full justify-start p-4 text-left"
              asChild
            >
              <Link href={`/login/${role.name.toLowerCase()}`}>
                <role.icon className="mr-4 h-6 w-6 text-accent" />
                <div className="flex-1">
                  <p className="font-semibold">{role.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {role.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
