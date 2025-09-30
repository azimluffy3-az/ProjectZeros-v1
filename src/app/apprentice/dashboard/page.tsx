'use client';

import { tasks, users, submissions } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle, Hourglass, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { format, formatDistanceToNow, isPast } from 'date-fns';
import { useEffect, useState } from 'react';

export default function ApprenticeDashboard() {
  const [apprentice, setApprentice] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        const currentUser = users.find(u => u.email === userEmail && u.role === 'Apprentice');
        setApprentice(currentUser);
      }
    }
  }, []);

  if (!apprentice) return <div>Loading apprentice data...</div>;
  
  const getTaskStatus = (taskId: string) => {
    const submission = submissions.find(s => s.taskId === taskId && s.apprenticeId === apprentice.id);
    const task = tasks.find(t => t.id === taskId);

    if (submission) {
      return { label: 'Completed', icon: <CheckCircle className="h-4 w-4 text-green-500" />, variant: 'default' } as const;
    }
    if (task && isPast(new Date(task.deadline))) {
      return { label: 'Pending', icon: <AlertTriangle className="h-4 w-4 text-red-500" />, variant: 'destructive' } as const;
    }
    return { label: 'In Progress', icon: <Hourglass className="h-4 w-4 text-yellow-500" />, variant: 'secondary' } as const;
  };

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
      <p className="text-muted-foreground mb-8">Here are your assigned tasks, {apprentice.name}. Keep up the great work!</p>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map(task => {
            const status = getTaskStatus(task.id);
            return (
              <Card key={task.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{task.title}</CardTitle>
                      <Badge variant={status.variant} className="whitespace-nowrap">
                          {status.icon}
                          <span className="ml-1">{status.label}</span>
                      </Badge>
                  </div>
                  <CardDescription className="line-clamp-2 pt-2">{task.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Deadline: {format(new Date(task.deadline), "PPP")} ({formatDistanceToNow(new Date(task.deadline), { addSuffix: true })})</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={`/apprentice/tasks/${task.id}`}>View Task</Link>
                  </Button>
                </CardFooter>
              </Card>
            )
        })}
      </div>
    </div>
  );
}
