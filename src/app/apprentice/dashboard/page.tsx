'use client';

import { tasks, users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle, Hourglass } from 'lucide-react';
import Link from 'next/link';
import { format, formatDistanceToNow } from 'date-fns';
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'In Progress':
        return <Hourglass className="h-4 w-4 text-yellow-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
      <p className="text-muted-foreground mb-8">Here are your assigned tasks, {apprentice.name}. Keep up the great work!</p>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map(task => (
          <Card key={task.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{task.title}</CardTitle>
                  <Badge variant={task.status === 'Completed' ? 'default' : 'secondary'} className="whitespace-nowrap">
                      {getStatusIcon(task.status)}
                      <span className="ml-1">{task.status}</span>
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
        ))}
      </div>
    </div>
  );
}
