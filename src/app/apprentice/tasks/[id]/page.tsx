'use client';

import { tasks, submissions, users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Clock, FileText, Link as LinkIcon, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useEffect, useState } from 'react';
import type { User, Submission } from '@/lib/types';

export default function TaskSubmissionPage({ params }: { params: { id: string } }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        const user = users.find(u => u.email === userEmail);
        setCurrentUser(user || null);
      }
    }
  }, []);

  const task = tasks.find(t => t.id === params.id);
  const submission = currentUser 
    ? submissions.find(s => s.taskId === params.id && s.apprenticeId === currentUser.id)
    : undefined;

  if (!task) return <div>Task not found</div>;

  return (
    <div className="container mx-auto p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{task.title}</CardTitle>
          <CardDescription>{task.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center text-muted-foreground">
            <Clock className="h-5 w-5 mr-2" />
            <span>Deadline: {format(new Date(task.deadline), "PPPp")}</span>
          </div>

          {submission ? (
             <Alert variant="default" className="bg-green-50 border-green-200 text-green-800">
                <CheckCircle className="h-4 w-4 !text-green-600" />
                <AlertTitle>Submission Complete!</AlertTitle>
                <AlertDescription>
                  You submitted this task on {format(new Date(submission.submittedAt), "PPPp")}.
                  {submission.content && <p className="mt-2">Link: <a href={submission.content} target="_blank" rel="noopener noreferrer" className="underline">{submission.content}</a></p>}
                  {submission.fileUrl && <p className="mt-2">File: {submission.fileUrl}</p>}
                </AlertDescription>
            </Alert>
          ) : (
            <form className="space-y-4 rounded-lg border p-6">
                <h3 className="text-lg font-semibold">Submit Your Deliverable</h3>
                <div className="space-y-2">
                    <Label htmlFor="content">Submission Link (e.g., Figma, Google Docs)</Label>
                    <div className='relative'>
                        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="content" placeholder="https://example.com/submission" className="pl-10" />
                    </div>
                </div>
                <div className="relative flex items-center">
                    <div className="flex-grow border-t"></div>
                    <span className="flex-shrink mx-4 text-muted-foreground text-sm">OR</span>
                    <div className="flex-grow border-t"></div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="file">Upload File</Label>
                    <div className='relative'>
                         <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="file" type="file" className="pl-10 file:text-foreground"/>
                    </div>
                </div>
                <Button type="submit" className="w-full">Submit Task</Button>
            </form>
          )}

        </CardContent>
        <CardFooter>
            {/* Can have additional actions here */}
        </CardFooter>
      </Card>
    </div>
  );
}
