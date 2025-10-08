'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import type { Submission, User, Task } from '@/lib/types';
import React, { useState, useEffect } from 'react';
import { useData } from '@/hooks/use-data';
import { format } from 'date-fns';

const SubmissionRow = ({
  submission,
  allUsers,
  allTasks,
}: {
  submission: Submission;
  allUsers: User[];
  allTasks: Task[];
}) => {
  const getApprentice = (id: string) => allUsers.find((u) => u.id === id);
  const getTask = (id: string) => allTasks.find((t) => t.id === id);

  const apprentice = getApprentice(submission.apprenticeId);
  const task = getTask(submission.taskId);
  const viewUrl = submission.content || submission.fileUrl;

  return (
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
      <TableCell>{format(new Date(submission.submittedAt), 'PPP')}</TableCell>
      <TableCell>
        <Badge variant={submission.status === 'Reviewed' ? 'default' : 'secondary'}>
          {submission.status}
        </Badge>
      </TableCell>
      <TableCell>
        {viewUrl && (
          <Button variant="outline" size="sm" asChild>
            <a href={viewUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              View
            </a>
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
};

export default function OperatorSubmissionsPage() {
  const { data } = useData();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div>Loading...</div>;
  }

  const { submissions = [], tasks = [], users = [] } = data;

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Submissions</h1>
        <p className="text-muted-foreground">Review all apprentice submissions.</p>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Apprentice</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Submitted At</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Deliverable</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.length > 0 ? (
              submissions.map((sub) => (
                <SubmissionRow
                  key={sub.id}
                  submission={sub}
                  allUsers={users}
                  allTasks={tasks}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No submissions yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
