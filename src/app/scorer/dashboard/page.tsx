
'use client';
import { submissions as initialSubmissions, tasks as initialTasks, users as initialUsers } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState, useEffect } from 'react';
import type { Submission, Task, User } from '@/lib/types';

export default function ScorerDashboard() {
  const [scorer, setScorer] = useState<User | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    const storedUsers = localStorage.getItem('users');
    const allUsers = storedUsers ? JSON.parse(storedUsers) : initialUsers;
    setUsers(allUsers);

    if (userEmail) {
      const currentUser = allUsers.find((u:User) => u.email === userEmail);
      if (currentUser && currentUser.role === 'Scorer') {
        setScorer(currentUser);
      }
    }

    const storedSubmissions = localStorage.getItem('submissions');
    setSubmissions(storedSubmissions ? JSON.parse(storedSubmissions) : initialSubmissions);

    const storedTasks = localStorage.getItem('tasks');
    setTasks(storedTasks ? JSON.parse(storedTasks) : initialTasks);

  }, []);

  if (!scorer) return <div>Scorer role not found or user not logged in.</div>;

  const submissionsToScore = submissions.filter(s => 
    s.status === 'Submitted' || 
    (s.status === 'Scoring in Progress' && s.scores && !s.scores.find(score => score.scorerId === scorer.id))
  );

  const getApprentice = (id: string) => users.find(u => u.id === id);
  const getTask = (id: string) => tasks.find(t => t.id === id);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">Scoring Dashboard</h1>
      <p className="text-muted-foreground mb-8">Submissions ready for your evaluation.</p>
      
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Apprentice</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Submitted At</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissionsToScore.map(sub => {
              const apprentice = getApprentice(sub.apprenticeId);
              const task = getTask(sub.taskId);
              const isFullyScored = sub.status === 'Scored';
              const userHasScored = sub.scores?.some(s => s.scorerId === scorer.id);

              return (
                <TableRow key={sub.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={apprentice?.avatar} alt={apprentice?.name} />
                        <AvatarFallback>{apprentice?.name?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{apprentice?.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{task?.title}</TableCell>
                  <TableCell>{format(new Date(sub.submittedAt), "PPP")}</TableCell>
                  <TableCell>
                    <Badge variant={isFullyScored ? 'default' : 'secondary'}>
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/scorer/submissions/${sub.id}`}>
                        {userHasScored ? 'View Score' : 'Score'}
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

    