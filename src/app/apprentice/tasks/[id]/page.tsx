import { tasks, submissions } from '@/lib/data';
import TaskSubmissionClient from './task-submission-client';

export default function TaskSubmissionPage({ params }: { params: { id: string } }) {
  const task = tasks.find(t => t.id === params.id);
  const taskSubmissions = submissions.filter(s => s.taskId === params.id);

  if (!task) return <div>Task not found</div>;

  return <TaskSubmissionClient task={task} submissions={taskSubmissions} />;
}
