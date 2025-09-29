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
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreateTaskForm } from '@/components/dashboard/create-task-form';
import { AIAnalysisClient } from '@/components/dashboard/ai-analysis-client';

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
              <TableHead>Status</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map(task => (
              <TableRow key={task.id}>
                <TableCell className="font-medium">{task.title}</TableCell>
                <TableCell><Badge variant="secondary">{task.status}</Badge></TableCell>
                <TableCell>{format(new Date(task.deadline), 'PPP')}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>View Submissions</DropdownMenuItem>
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
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Submissions Overview</h2>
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
            {submissions.map(sub => {
              const apprentice = getApprentice(sub.apprenticeId);
              const task = getTask(sub.taskId);
              return (
              <TableRow key={sub.id}>
                <TableCell>{apprentice?.name}</TableCell>
                <TableCell>{task?.title}</TableCell>
                <TableCell>{format(new Date(sub.submittedAt), 'PPP')}</TableCell>
                <TableCell><Badge variant={sub.status === 'Scored' ? 'default' : 'secondary'}>{sub.status}</Badge></TableCell>
              </TableRow>
            )})}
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
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="ai-analysis">AI Analysis</TabsTrigger>
        </TabsList>
        <TabsContent value="tasks" className="mt-6">
          <TasksTab />
        </TabsContent>
        <TabsContent value="submissions" className="mt-6">
          <SubmissionsTab />
        </TabsContent>
        <TabsContent value="ai-analysis" className="mt-6">
          <AIAnalysisClient />
        </TabsContent>
      </Tabs>
    </div>
  );
}
