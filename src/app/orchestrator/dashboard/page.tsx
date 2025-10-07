
'use client';
import { submissions as initialSubmissions, tasks as initialTasks, users } from '@/lib/data';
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
import { MoreHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreateTaskForm } from '@/components/dashboard/create-task-form';
import { EditTaskForm } from '@/components/dashboard/edit-task-form';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Score, ScoreRecord, Submission, Task } from '@/lib/types';
import React, { useState, useEffect } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

function TasksTab({ tasks, onAddTask, onEditTask, onDeleteTask }: { tasks: Task[], onAddTask: (task: Task) => void, onEditTask: (task: Task) => void, onDeleteTask: (taskId: string) => void }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Tasks</h2>
        <CreateTaskForm onAddTask={onAddTask} />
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
                      <EditTaskForm task={task} onEditTask={onEditTask}>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>
                      </EditTaskForm>
                       <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <DropdownMenuItem className="text-red-500" onSelect={(e) => e.preventDefault()}>
                              Delete
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the task
                              "{task.title}".
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => onDeleteTask(task.id)}>
                              Delete Task
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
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

const SubmissionRow = ({ submission, allUsers, allTasks }: { submission: Submission, allUsers: User[], allTasks: Task[] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const getApprentice = (id: string) => allUsers.find(u => u.id === id);
    const getTask = (id:string) => allTasks.find(t => t.id === id);
    const getScorer = (id: string | undefined) => allUsers.find(u => u.id === id);

    const calculateTotalScore = (score: Score) => {
        if (!score) return 0;
        return Object.values(score).reduce((sum, val) => sum + (val as number), 0);
    };
    
    const getAverageScore = (scores: ScoreRecord[] | undefined) => {
        if (!scores || scores.length === 0) return 'N/A';
        const validScores = scores.filter(s => s.scorerId);
        if (validScores.length === 0) return 'N/A';
        const total = validScores.reduce((acc, record) => acc + calculateTotalScore(record.score), 0);
        const average = total / (validScores.length * 50) * 50; // Average out of 50
        return `${average.toFixed(1)} / 50`;
    }

    const getScorers = (scores: ScoreRecord[] | undefined) => {
        if (!scores || scores.length === 0) return 'Not Assigned';
        const scorerNames = scores.map(record => getScorer(record.scorerId)?.name).filter(Boolean);
        if(scorerNames.length === 0) return 'Not Assigned';
        return scorerNames.join(', ');
    }

    const apprentice = getApprentice(submission.apprenticeId);
    const task = getTask(submission.taskId);
    const validScores = submission.scores?.filter(s => s.scorerId) || [];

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
            <TableCell>{getScorers(submission.scores)}</TableCell>
            <TableCell>
                <Badge variant={submission.status === 'Scored' ? 'default' : (submission.status === 'Scoring in Progress' ? 'secondary' : 'outline')}>
                {submission.status}
                </Badge>
            </TableCell>
            <TableCell className="text-right font-mono">
                {validScores.length > 0 ? (
                    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                        <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="sm" className="w-full justify-end">
                            {getAverageScore(submission.scores)}
                            {isOpen ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
                        </Button>
                        </CollapsibleTrigger>
                    </Collapsible>
                ) : 'N/A'}
            </TableCell>
        </TableRow>
        {isOpen && (
            <TableRow>
                <TableCell colSpan={5} className="p-0">
                    <div className="p-4 bg-muted/50">
                        <h4 className="font-semibold mb-4 text-base">Detailed Scores</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {validScores.map((record, index) => (
                                <div key={index} className="border rounded-lg p-3 bg-background">
                                    <p className="font-bold mb-2">{getScorer(record.scorerId)?.name} - Total: {calculateTotalScore(record.score)}</p>
                                    <ul className="text-sm space-y-1">
                                        {Object.entries(record.score).map(([metric, value]) => (
                                            <li key={metric} className="flex justify-between">
                                                <span className="capitalize text-muted-foreground">{metric}:</span>
                                                <span>{value}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </TableCell>
            </TableRow>
        )}
        </React.Fragment>
    )
}

function SubmissionsTab({ submissions, users, tasks }: { submissions: Submission[], users: User[], tasks: Task[] }) {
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
            {submissions.map(sub => (
              <SubmissionRow key={sub.id} submission={sub} allUsers={users} allTasks={tasks} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default function OrchestratorDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);

  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks');
    const storedSubmissions = localStorage.getItem('submissions');
    const storedUsers = localStorage.getItem('users');
    
    if (storedTasks) setTasks(JSON.parse(storedTasks));
    else setTasks(initialTasks);

    if (storedSubmissions) setSubmissions(JSON.parse(storedSubmissions));
    else setSubmissions(initialSubmissions);

    if (storedUsers) setAllUsers(JSON.parse(storedUsers));
    else setAllUsers(users);

  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const orchestrator = allUsers.find(u => u.role === 'Orchestrator');

  const handleAddTask = (newTask: Task) => {
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const handleEditTask = (updatedTask: Task) => {
    const updatedTasks = tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task));
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };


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
          <TasksTab tasks={tasks} onAddTask={handleAddTask} onEditTask={handleEditTask} onDeleteTask={handleDeleteTask} />
        </TabsContent>
        <TabsContent value="submissions" className="mt-6">
          <SubmissionsTab submissions={submissions} users={allUsers} tasks={tasks} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

    