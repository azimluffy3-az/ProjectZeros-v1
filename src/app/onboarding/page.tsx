
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleCompleteOnboarding = () => {
    toast({
      title: 'Onboarding Complete!',
      description: 'Welcome to Zeros Journey. Your adventure begins now.',
    });
    router.push('/');
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="absolute top-8 left-8">
          <Link href="/">
            <Logo />
          </Link>
      </div>
      <Card className="w-full max-w-2xl mt-24">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome, Apprentice Zero!</CardTitle>
          <CardDescription>
            You are about to embark on a journey of accelerated learning and skill development. Please confirm your intent to join the program.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="space-y-4">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter your full name" />
            </div>
            <div className="space-y-4">
                <Label htmlFor="employeeId">Employee ID</Label>
                <Input id="employeeId" placeholder="Enter your employee ID" />
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Confirmation</h3>
                 <div className="items-top flex space-x-2">
                    <Checkbox id="terms" />
                    <div className="grid gap-1.5 leading-none">
                        <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                        Voluntary Confirmation
                        </label>
                        <p className="text-sm text-muted-foreground">
                            I acknowledge that my participation in the ZEROS program is entirely voluntary and I have read and understood the program objectives.
                        </p>
                    </div>
                </div>
            </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button onClick={handleCompleteOnboarding}>Complete Onboarding</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
