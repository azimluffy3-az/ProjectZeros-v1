
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { UserPlus, Check } from 'lucide-react';
import { users as initialUsers } from '@/lib/data';
import type { User } from '@/lib/types';


type OnboardedUser = {
  id: string;
  name: string;
  employeeId: string;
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
    // This function would typically interact with a backend or a global state management library.
    // For now, we'll simulate by updating localStorage.
    
    const newApprentice: User = {
      id: onboardedUser.employeeId,
      name: onboardedUser.name,
      email: `${onboardedUser.name.toLowerCase().replace(' ', '.')}@example.com`,
      avatar: `https://picsum.photos/seed/${onboardedUser.employeeId}/100/100`,
      role: 'Apprentice',
      password: '123456' // A default password
    };
    
    // In a real app, you would fetch users from a single source of truth.
    // Here we just add it to our mock data array to simulate.
    const currentUsers = initialUsers;
    const userExists = currentUsers.find(u => u.id === newApprentice.id);

    if (userExists) {
        toast({
            title: 'User Already Exists',
            description: `${newApprentice.name} has already been added.`,
            variant: 'destructive',
        });
        return;
    }

    // Add to the main users list (for this session, this doesn't persist across reloads without a proper data layer)
    // To make it persist, we would need to also save the main user list to localStorage
    // For now, this is a good simulation
    initialUsers.push(newApprentice); 
    
    // Remove from onboarding list
    const updatedOnboardedUsers = onboardedUsers.filter(u => u.id !== onboardedUser.id);
    setOnboardedUsers(updatedOnboardedUsers);
    localStorage.setItem('onboardedUsers', JSON.stringify(updatedOnboardedUsers));

    toast({
      title: 'Apprentice Approved',
      description: `${newApprentice.name} has been added to the program.`,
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
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Onboarded At</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {onboardedUsers.length > 0 ? (
                  onboardedUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.employeeId}</TableCell>
                      <TableCell>{format(new Date(user.onboardedAt), 'PPP p')}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" onClick={() => approveApprentice(user)}>
                          <Check className="mr-2" />
                          Approve
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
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
