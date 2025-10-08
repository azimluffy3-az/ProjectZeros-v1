
'use client';

import { users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Clock, FileText, Link as LinkIcon, CheckCircle, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useEffect, useState } from 'react';
import type { User, Submission, Task } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useData } from '@/hooks/use-data';
import { useToast } from '@/hooks/use-toast';

export default function TaskSubmissionClient({ task, submissions: initialSubmissions }: { task: Task, submissions: Submission[] }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  const { data, setData } = useData();
  const { toast } = useToast();
  
  const [submissionLink, setSubmissionLink] = useState('');
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        const user = data.users.find(u => u.email === userEmail);
        setCurrentUser(user || null);
      }
    }
  }, [data.users]);

  const submission = currentUser
    ? data.submissions.find(s => s.apprenticeId === currentUser.id && s.taskId === task.id)
    : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
        toast({ title: "Error", description: "You must be logged in to submit a task.", variant: "destructive" });
        return;
    }
    if (!submissionLink && !submissionFile) {
        toast({ title: "Error", description: "Please provide a submission link or upload a file.", variant: "destructive" });
        return;
    }

    let fileUrl: string | undefined;
    if (submissionFile) {
      fileUrl = URL.createObjectURL(submissionFile);
    }

    const newSubmission: Submission = {
        id: `sub-${currentUser.id}-${task.id}-${Date.now()}`,
        taskId: task.id,
        apprenticeId: currentUser.id,
        submittedAt: new Date().toISOString(),
        content: submissionLink,
        file: submissionFile || undefined,
        fileUrl: fileUrl,
        status: 'Submitted'
    };

    const updatedSubmissions = [...data.submissions, newSubmission];
    setData({ ...data, submissions: updatedSubmissions });

    toast({
        title: "Task Submitted!",
        description: "Your submission has been received.",
    });
  };

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          <span className="sr-only">Back</span>
        </Button>
        <h1 className="text-2xl font-bold">{task.title}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{task.title}</CardTitle>
          <CardDescription>{task.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center text-muted-foreground">
            <Clock className="h-5 w-5 mr-2" />
            {isClient ? <span>Deadline: {format(new Date(task.deadline), "PPPp")}</span> : <div className="h-5 w-48 bg-muted animate-pulse rounded" />}
          </div>

          {task.fileUrl && (
            <div className="space-y-2">
                <h3 className="font-semibold">Task Attachment</h3>
                <Button variant="outline" asChild>
                    <a href={task.fileUrl} target="_blank" rel="noopener noreferrer">
                        <FileText className="mr-2" />
                        View Attachment
                    </a>
                </Button>
            </div>
          )}

          {submission ? (
             <Alert variant="default" className="bg-green-50 border-green-200 text-green-800">
                <CheckCircle className="h-4 w-4 !text-green-600" />
                <AlertTitle>Submission Complete!</AlertTitle>
                <AlertDescription>
                  You submitted this task on {isClient ? format(new Date(submission.submittedAt), "PPPp") : '...'}
                  {submission.content && <p className="mt-2">Link: <a href={submission.content} target="_blank" rel="noopener noreferrer" className="underline">{submission.content}</a></p>}
                  {submission.fileUrl && <p className="mt-2">File: <a href={submission.fileUrl} target="_blank" rel="noopener noreferrer" className="underline">{submission.file?.name}</a></p>}
                </AlertDescription>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border p-6">
                <h3 className="text-lg font-semibold">Submit Your Deliverable</h3>
                <div className="space-y-2">
                    <Label htmlFor="content">Submission Link (e.g., Figma, Google Docs)</Label>
                    <div className='relative'>
                        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="content" placeholder="https://example.com/submission" className="pl-10" value={submissionLink} onChange={(e) => setSubmissionLink(e.target.value)} />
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
                        <Input id="file" type="file" className="pl-10 file:text-foreground" onChange={(e) => setSubmissionFile(e.target.files ? e.target.files[0] : null)} />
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
