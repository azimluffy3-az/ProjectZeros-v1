
'use client';

import { useEffect, useState } from 'react';
import TaskSubmissionClient from './task-submission-client';
import { useData } from '@/hooks/use-data';
import type { Task, Submission } from '@/lib/types';
import { useParams } from 'next/navigation';

function TaskSubmissionPageContent() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { data } = useData();
  const [task, setTask] = useState<Task | null>(null);
  const [taskSubmissions, setTaskSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if ((data.tasks.length > 0 || data.submissions.length > 0) && id) {
      const foundTask = data.tasks.find(t => t.id === id);
      setTask(foundTask || null);
      
      const foundSubmissions = data.submissions.filter(s => s.taskId === id);
      setTaskSubmissions(foundSubmissions);
      
      setIsLoading(false);
    }
  }, [data, id]);

  if (isLoading) {
    return <div>Loading task...</div>;
  }

  if (!task) {
    return <div>Task not found</div>;
  }

  return <TaskSubmissionClient task={task} submissions={taskSubmissions} />;
}

export default function TaskSubmissionPage() {
  return <TaskSubmissionPageContent />;
}
