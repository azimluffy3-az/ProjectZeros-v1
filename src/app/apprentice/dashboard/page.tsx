
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle, Hourglass, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { format, formatDistanceToNow, isPast } from 'date-fns';
import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { User } from '@/lib/types';
import { useData } from '@/hooks/use-data';

type TaskStatus = {
  label: 'Completed' | 'Pending' | 'In Progress';
  icon: JSX.Element;
  variant: 'default' | 'destructive' | 'secondary';
};

export default function ApprenticeDashboard() {
  const [apprentice, setApprentice] = useState<User | null>(null);
  const { data } = useData();
  const { users, tasks, submissions } = data;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        const currentUser = users.find(u => u.email === userEmail && u.role === 'Apprentice');
        setApprentice(currentUser || null);
      }
    }
  }, [users]);

  if (!apprentice) {
    return (
      <div className="container mx-auto p-4 md:p-6">
        <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
        <p className="text-muted-foreground mb-8">Loading your tasks...</p>
      </div>
    );
  }

  const getTaskStatus = (taskId: string): TaskStatus => {
    const submission = submissions.find(s => s.taskId === taskId && s.apprenticeId === apprentice.id);
    const task = tasks.find(t => t.id === taskId);

    if (submission) {
      return { label: 'Completed', icon: <CheckCircle className="h-4 w-4 text-green-500" />, variant: 'default' };
    }
    if (task && isPast(new Date(task.deadline))) {
      return { label: 'Pending', icon: <AlertTriangle className="h-4 w-4 text-red-500" />, variant: 'destructive' };
    }
    return { label: 'In Progress', icon: <Hourglass className="h-4 w-4 text-yellow-500" />, variant: 'secondary' };
  };

  const apprenticeTasks = tasks.map(task => ({
    ...task,
    status: getTaskStatus(task.id),
  }));
  
  const activeTasks = apprenticeTasks.filter(t => t.status.label === 'In Progress' || t.status.label === 'Pending');
  const completedTasks = apprenticeTasks.filter(t => t.status.label === 'Completed');

  const TaskCard = ({ task }: { task: typeof apprenticeTasks[0] }) => (
    <Card key={task.id} className="flex flex-col">
        <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg">{task.title}</CardTitle>
            <Badge variant={task.status.variant} className="whitespace-nowrap flex items-center">
                {task.status.icon}
                <span className="ml-1">{task.status.label}</span>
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
  );

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
      <p className="text-muted-foreground mb-8">Here are your assigned tasks, {apprentice.name}. Keep up the great work!</p>
      
      <Tabs defaultValue="active">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active">Active Tasks</TabsTrigger>
            <TabsTrigger value="completed">Completed Tasks</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {activeTasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
             {activeTasks.length === 0 && (
                <div className="text-center text-muted-foreground py-12">
                    <p>No active tasks at the moment. Great job!</p>
                </div>
            )}
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {completedTasks.map(task => (
                     <TaskCard key={task.id} task={task} />
                ))}
            </div>
            {completedTasks.length === 0 && (
                <div className="text-center text-muted-foreground py-12">
                    <p>You haven't completed any tasks yet.</p>
                </div>
            )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
