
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import type { Role } from '@/lib/types';
import { users } from '@/lib/data';

const roleMappings: Record<string, Role> = {
  orchestrator: 'Orchestrator',
  operator: 'Operator',
  scorer: 'Scorer',
  apprentice: 'Apprentice',
};

export default function RoleLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();

  const roleSlug = Array.isArray(params.role) ? params.role[0] : params.role;
  const role = roleMappings[roleSlug] || 'User';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = users.find(
      (u) => u.role === role && u.email === email
    );

    if (!user) {
        setError('Invalid email for this role.');
        return;
    }

    const correctPassword = user.password || '123456';
    if (password !== correctPassword) {
        setError('Invalid password.');
        return;
    }


    if (typeof window !== 'undefined') {
      localStorage.setItem('userEmail', email);
    }
    
    switch (role) {
      case 'Orchestrator':
        router.push('/orchestrator/dashboard');
        break;
      case 'Operator':
        router.push('/operator/dashboard');
        break;
      case 'Scorer':
        router.push('/scorer/dashboard');
        break;
      case 'Apprentice':
        router.push('/apprentice/dashboard');
        break;
      default:
        setError('Invalid role.');
        break;
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-8 left-8">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <div className="relative mb-4">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -left-12 top-1/2 -translate-y-1/2"
              onClick={() => router.push('/login')}
            >
              <ArrowLeft />
            </Button>
            <div className="text-center">
              <CardTitle className="text-2xl">
                {role} Login
              </CardTitle>
              <CardDescription>
                Enter your credentials to access your account.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            {error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Login Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                />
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
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/onboarding" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
