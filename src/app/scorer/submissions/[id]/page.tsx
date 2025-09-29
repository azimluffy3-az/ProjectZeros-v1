import { submissions, tasks, users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { format } from 'date-fns';

const scoringMetrics = [
    { id: 'depth', label: 'Depth Score' },
    { id: 'relevance', label: 'Relevance Score' },
    { id: 'applicability', label: 'Applicability' },
    { id: 'authenticity', label: 'Authenticity/Novelty' },
    { id: 'packaging', label: 'Packaging' },
];

export default function ScoreSubmissionPage({ params }: { params: { id: string } }) {
  const submission = submissions.find(s => s.id === params.id);
  if (!submission) return <div>Submission not found</div>;

  const task = tasks.find(t => t.id === submission.taskId);
  const apprentice = users.find(u => u.id === submission.apprenticeId);

  return (
    <div className="container mx-auto p-4 md:p-6 grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Submission Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-muted-foreground">Task</Label>
              <p>{task?.title}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Apprentice</Label>
              <p>{apprentice?.name}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Submitted At</Label>
              <p>{format(new Date(submission.submittedAt), "PPPp")}</p>
            </div>
            <div className="space-y-2 flex flex-col items-start">
              <Label className="text-muted-foreground">Deliverable</Label>
              {submission.content && <a href={submission.content} target="_blank" rel="noopener noreferrer" className="text-accent underline break-all">{submission.content}</a>}
              {submission.fileUrl && <Button variant="outline" asChild><a href={submission.fileUrl} target="_blank" rel="noopener noreferrer" download>Download File</a></Button>}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Score Submission</CardTitle>
            <CardDescription>Use the sliders to score the submission based on the defined metrics (0-10).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {scoringMetrics.map(metric => (
              <div key={metric.id} className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor={metric.id}>{metric.label}</Label>
                    <span className="text-lg font-bold w-12 text-center">{submission.score?.[metric.id as keyof typeof submission.score] ?? 5}</span>
                </div>
                <Slider
                  id={metric.id}
                  defaultValue={[submission.score?.[metric.id as keyof typeof submission.score] ?? 5]}
                  max={10}
                  step={1}
                  disabled={submission.status === 'Scored'}
                />
              </div>
            ))}
          </CardContent>
          <CardFooter>
            {submission.status !== 'Scored' && <Button className="w-full">Save Score</Button>}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
