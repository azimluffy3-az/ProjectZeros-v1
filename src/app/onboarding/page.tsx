
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleCompleteOnboarding = () => {
    if (!name || !email || !password || !agreed) {
      toast({
        title: 'Incomplete Form',
        description: 'Please fill out all fields and agree to the terms.',
        variant: 'destructive',
      });
      return;
    }

    const newOnboardedUser = {
      id: `onboard-${Date.now()}`,
      name,
      email,
      password,
      onboardedAt: new Date().toISOString(),
    };

    if (typeof window !== 'undefined') {
      const onboardedUsers = JSON.parse(localStorage.getItem('onboardedUsers') || '[]');
      onboardedUsers.push(newOnboardedUser);
      localStorage.setItem('onboardedUsers', JSON.stringify(onboardedUsers));
    }

    toast({
      title: 'Onboarding Complete!',
      description: 'Welcome to Zeros Journey. Your application has been submitted.',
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
                <Input id="name" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-4">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
             <div className="space-y-4">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                    <Input id="password" type={showPassword ? "text" : "password"} placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                </div>
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Confirmation</h3>
                 <div className="items-top flex space-x-2">
                    <Checkbox id="terms" checked={agreed} onCheckedChange={(checked) => setAgreed(!!checked)} />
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
