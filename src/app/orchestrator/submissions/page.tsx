
'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Submission, Task, User } from '@/lib/types';
import React, { useState, useEffect } from 'react';
import { useData } from '@/hooks/use-data';
import { format } from 'date-fns';

const SubmissionRow = ({ submission, allUsers, allTasks }: { submission: Submission, allUsers: User[], allTasks: Task[] }) => {
    const getApprentice = (id: string) => allUsers.find(u => u.id === id);
    const getTask = (id:string) => allTasks.find(t => t.id === id);

    const apprentice = getApprentice(submission.apprenticeId);
    const task = getTask(submission.taskId);

    return (
        <React.Fragment>
        <TableRow>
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
            <TableCell>{format(new Date(submission.submittedAt), "PPP")}</TableCell>
            <TableCell>
                <Badge variant={submission.status === 'Reviewed' ? 'default' : 'secondary'}>
                {submission.status}
                </Badge>
            </TableCell>
        </TableRow>
        </React.Fragment>
    )
}

function SubmissionsTab({ submissions, users, tasks }: { submissions: Submission[], users: User[], tasks: Task[] }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border">
        <Table>
           <TableHeader>
            <TableRow>
              <TableHead>Apprentice</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Submitted At</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map(sub => (
              <SubmissionRow key={sub.id} submission={sub} allUsers={users} allTasks={tasks} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default function OrchestratorSubmissionsPage() {
    const { data } = useData();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return <div>Loading...</div>;
    }

    const { submissions = [], users = [], tasks = [] } = data;

    return (
        <div className="container mx-auto p-4 md:p-6">
            <h1 className="text-3xl font-bold mb-2">Submissions</h1>
            <p className="text-muted-foreground mb-8">Review and track all apprentice submissions.</p>
            <SubmissionsTab submissions={submissions} users={users} tasks={tasks} />
        </div>
    );
}
