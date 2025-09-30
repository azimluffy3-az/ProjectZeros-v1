'use client';
import { submissions, tasks, users } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreateTaskForm } from '@/components/dashboard/create-task-form';
import { EditTaskForm } from '@/components/dashboard/edit-task-form';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Score, ScoreRecord } from '@/lib/types';

function TasksTab() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Tasks</h2>
        <CreateTaskForm />
      </div>
       <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map(task => (
              <TableRow key={task.id}>
                <TableCell className="font-medium">{task.title}</TableCell>
                <TableCell>{format(new Date(task.deadline), 'PPP')}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <EditTaskForm task={task}>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>
                      </EditTaskForm>
                      <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function SubmissionsTab() {
  const getApprentice = (id: string) => users.find(u => u.id === id);
  const getTask = (id:string) => tasks.find(t => t.id === id);
  const getScorer = (id: string | undefined) => users.find(u => u.id === id);

  const calculateTotalScore = (score: Score) => {
    if (!score) return 0;
    return Object.values(score).reduce((sum, val) => sum + (val as number), 0);
  };

  const getAverageScore = (scores: ScoreRecord[] | undefined) => {
    if (!scores || scores.length === 0) return 'N/A';
    const validScores = scores.filter(s => s.scorerId);
    if (validScores.length === 0) return 'N/A';
    const total = validScores.reduce((acc, record) => acc + calculateTotalScore(record.score), 0);
    const average = total / validScores.length;
    return `${average.toFixed(1)} / 50`;
  }
  
  const getScorers = (scores: ScoreRecord[] | undefined) => {
    if (!scores || scores.length === 0) return 'Not Assigned';
    const scorerNames = scores.map(record => getScorer(record.scorerId)?.name).filter(Boolean);
    if(scorerNames.length === 0) return 'Not Assigned';
    return scorerNames.join(', ');
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Submissions Overview</h2>
       <div className="rounded-lg border">
        <Table>
           <TableHeader>
            <TableRow>
              <TableHead>Apprentice</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Scorers</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Avg Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map(sub => {
              const apprentice = getApprentice(sub.apprenticeId);
              const task = getTask(sub.taskId);

              return (
                <TableRow key={sub.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={apprentice?.avatar} alt={apprentice?.name} />
                        <AvatarFallback>{apprentice?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{apprentice?.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{task?.title}</TableCell>
                  <TableCell>{getScorers(sub.scores)}</TableCell>
                  <TableCell>
                    <Badge variant={sub.status === 'Scored' ? 'default' : (sub.status === 'Scoring in Progress' ? 'secondary' : 'outline')}>
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {sub.scores && sub.scores.filter(s => s.scorerId).length > 0 ? (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger>{getAverageScore(sub.scores)}</TooltipTrigger>
                                <TooltipContent>
                                    <div className="grid gap-y-1">
                                        {sub.scores.filter(s => s.scorerId).map((record, index) => (
                                          <div key={index} className="flex justify-between gap-x-4">
                                            <span>{getScorer(record.scorerId)?.name}:</span><span className="font-bold">{calculateTotalScore(record.score)}</span>
                                          </div>
                                        ))}
                                    </div>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    ) : 'N/A'}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default function OrchestratorDashboard() {
  const orchestrator = users.find(u => u.role === 'Orchestrator');

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">Welcome, {orchestrator?.name}!</h1>
      <p className="text-muted-foreground mb-8">Oversee, manage, and analyze the ZEROS program from here.</p>

      <Tabs defaultValue="tasks">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
        </TabsList>
        <TabsContent value="tasks" className="mt-6">
          <TasksTab />
        </TabsContent>
        <TabsContent value="submissions" className="mt-6">
          <SubmissionsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
