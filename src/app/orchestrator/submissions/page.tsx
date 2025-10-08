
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const SubmissionRow = ({ submission, allTasks }: { submission: Submission, allTasks: Task[] }) => {
    const getTask = (id:string) => allTasks.find(t => t.id === id);
    const task = getTask(submission.taskId);

    return (
        <TableRow>
            <TableCell>{task?.title}</TableCell>
            <TableCell>{format(new Date(submission.submittedAt), "PPP")}</TableCell>
            <TableCell>
                <Badge variant={submission.status === 'Reviewed' ? 'default' : 'secondary'}>
                {submission.status}
                </Badge>
            </TableCell>
            <TableCell>
              {(submission.content || submission.fileUrl) && (
                <Button variant="outline" size="sm" asChild>
                  <a href={submission.content || submission.fileUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View
                  </a>
                </Button>
              )}
            </TableCell>
        </TableRow>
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
    const apprentices = users.filter(u => u.role === 'Apprentice');

    const submissionsByApprentice = apprentices.map(apprentice => {
        const apprenticeSubmissions = submissions.filter(s => s.apprenticeId === apprentice.id);
        return {
            apprentice,
            submissions: apprenticeSubmissions
        }
    }).filter(item => item.submissions.length > 0);

    return (
        <div className="container mx-auto p-4 md:p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Submissions</h1>
                <p className="text-muted-foreground">Review and track all apprentice submissions grouped by user.</p>
            </div>

            {submissionsByApprentice.length > 0 ? (
                 <Accordion type="multiple" className="w-full space-y-4">
                    {submissionsByApprentice.map(({ apprentice, submissions }) => (
                        <AccordionItem value={apprentice.id} key={apprentice.id} className="border rounded-lg">
                            <AccordionTrigger className="p-4 hover:no-underline">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-10 w-10 border">
                                        <AvatarImage src={apprentice.avatar} />
                                        <AvatarFallback>{apprentice.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="text-left">
                                        <div className="font-semibold">{apprentice.name}</div>
                                        <div className="text-sm text-muted-foreground">{submissions.length} submission(s)</div>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="p-0">
                                <div className="border-t">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                            <TableHead>Task</TableHead>
                                            <TableHead>Submitted At</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>View</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {submissions.map(sub => (
                                                <SubmissionRow key={sub.id} submission={sub} allTasks={tasks} />
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                 </Accordion>
            ) : (
                 <div className="flex items-center justify-center h-64 border-dashed border-2 rounded-lg">
                    <p className="text-muted-foreground">No submissions yet.</p>
                </div>
            )}
        </div>
    );
}
