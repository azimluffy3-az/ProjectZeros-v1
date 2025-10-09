
'use client';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { format } from 'date-fns';
import { MoreHorizontal } from 'lucide-react';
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
import { CreateTaskForm } from '@/components/dashboard/create-task-form';
import { EditTaskForm } from '@/components/dashboard/edit-task-form';
import type { Task } from '@/lib/types';
import React, { useState, useEffect } from 'react';
import { useData } from '@/hooks/use-data';

function TasksManager({ tasks, onAddTask, onEditTask, onDeleteTask }: { tasks: Task[], onAddTask: (task: Task) => void, onEditTask: (task: Task) => void, onDeleteTask: (taskId: string) => void }) {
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

export default function OrchestratorDashboard() {
  const { data, setData } = useData();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div>Loading...</div>;
  }

  const { tasks = [], users = [] } = data;
  const orchestrator = users.find(u => u.role === 'Orchestrator');

  const handleAddTask = (newTask: Task) => {
    const updatedTasks = [...data.tasks, newTask];
    setData({ ...data, tasks: updatedTasks });
  };

  const handleEditTask = (updatedTask: Task) => {
    const updatedTasks = data.tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task));
    setData({ ...data, tasks: updatedTasks });
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = data.tasks.filter((task) => task.id !== taskId);
    setData({ ...data, tasks: updatedTasks });
  };


  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">Welcome, {orchestrator?.name}!</h1>
      <p className="text-muted-foreground mb-8">Oversee, manage, and analyze the ZEROS program from here.</p>

      <TasksManager tasks={tasks} onAddTask={handleAddTask} onEditTask={handleEditTask} onDeleteTask={handleDeleteTask} />
    </div>
  );
}
