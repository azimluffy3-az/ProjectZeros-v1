
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Check, X } from 'lucide-react';
import { users as initialUsers } from '@/lib/data';
import type { User } from '@/lib/types';


type OnboardedUser = {
  id: string;
  name: string;
  email: string;
  password?: string;
  onboardedAt: string;
};

export default function OnboardingPage() {
  const [onboardedUsers, setOnboardedUsers] = useState<OnboardedUser[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUsers = JSON.parse(localStorage.getItem('onboardedUsers') || '[]');
      setOnboardedUsers(storedUsers);
    }
  }, []);

  const approveApprentice = (onboardedUser: OnboardedUser) => {
    const newApprentice: User = {
      id: `emp-${Date.now()}`,
      name: onboardedUser.name,
      email: onboardedUser.email,
      avatar: `https://picsum.photos/seed/${onboardedUser.email}/100/100`,
      role: 'Apprentice',
      password: onboardedUser.password || '123456'
    };
    
    const currentUsers = initialUsers;
    const userExists = currentUsers.find(u => u.email === newApprentice.email);

    if (userExists) {
        toast({
            title: 'User Already Exists',
            description: `${newApprentice.name} has already been added.`,
            variant: 'destructive',
        });
        return;
    }

    initialUsers.push(newApprentice); 
    
    const updatedOnboardedUsers = onboardedUsers.filter(u => u.id !== onboardedUser.id);
    setOnboardedUsers(updatedOnboardedUsers);
    localStorage.setItem('onboardedUsers', JSON.stringify(updatedOnboardedUsers));

    toast({
      title: 'Apprentice Approved',
      description: `${newApprentice.name} has been added to the program.`,
    });
  };

  const rejectApprentice = (onboardedUser: OnboardedUser) => {
    const updatedOnboardedUsers = onboardedUsers.filter(u => u.id !== onboardedUser.id);
    setOnboardedUsers(updatedOnboardedUsers);
    localStorage.setItem('onboardedUsers', JSON.stringify(updatedOnboardedUsers));

    toast({
      title: 'Apprentice Rejected',
      description: `${onboardedUser.name}'s application has been rejected.`,
      variant: 'destructive',
    });
  };

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Apprentice Onboarding</h1>
        <p className="text-muted-foreground">Review and approve new apprentices who have completed onboarding.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Approvals</CardTitle>
          <CardDescription>
            {onboardedUsers.length > 0 
                ? 'The following individuals have completed the onboarding process.'
                : 'There are no pending apprentice approvals at this time.'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {onboardedUsers.length > 0 ? (
                  onboardedUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button size="sm" variant="outline" onClick={() => rejectApprentice(user)}>
                          <X className="mr-2" />
                          Reject
                        </Button>
                        <Button size="sm" onClick={() => approveApprentice(user)}>
                          <Check className="mr-2" />
                          Approve
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                      No apprentices awaiting approval.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
