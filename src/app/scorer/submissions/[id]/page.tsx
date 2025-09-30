
'use client';

import { submissions, tasks, users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { format } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import type { Score } from '@/lib/types';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const scoringMetrics = [
    { id: 'depth', label: 'Depth Score' },
    { id: 'relevance', label: 'Relevance Score' },
    { id: 'applicability', label: 'Applicability' },
    { id: 'authenticity', label: 'Authenticity/Novelty' },
    { id: 'packaging', label: 'Packaging' },
];

function ScoreTab({ score, isScored, index }: { score: Score | undefined, isScored: boolean, index: number }) {
    const [currentScores, setCurrentScores] = useState(score || { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 });

    const handleSliderChange = (metricId: string, value: number[]) => {
        setCurrentScores(prev => ({...prev!, [metricId]: value[0]}));
    };
    
    return (
        <div className="space-y-8">
            {scoringMetrics.map(metric => (
              <div key={metric.id} className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor={`${metric.id}-${index}`}>{metric.label}</Label>
                    <span className="text-lg font-bold w-12 text-center">{currentScores[metric.id as keyof Score]}</span>
                </div>
                <Slider
                  id={`${metric.id}-${index}`}
                  defaultValue={[currentScores[metric.id as keyof Score]]}
                  onValueChange={(value) => handleSliderChange(metric.id, value)}
                  max={10}
                  step={1}
                  disabled={isScored}
                />
              </div>
            ))}
        </div>
    );
}

export default function ScoreSubmissionPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const submission = submissions.find(s => s.id === id);

    if (!submission) return <div>Submission not found</div>;

    const task = tasks.find(t => t.id === submission.taskId);
    const apprentice = users.find(u => u.id === submission.apprenticeId);
    
    const isScored = submission.status === 'Scored';
    
    const scores = submission.scores || [];

  return (
    <div className="container mx-auto p-4 md:p-6">
        <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
            </Button>
            <h1 className="text-2xl font-bold">Score Submission</h1>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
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
                <CardContent>
                    <Tabs defaultValue="score1" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="score1">Score 1</TabsTrigger>
                        <TabsTrigger value="score2">Score 2</TabsTrigger>
                        <TabsTrigger value="score3">Score 3</TabsTrigger>
                    </TabsList>
                    <TabsContent value="score1" className="mt-6">
                        <ScoreTab score={scores[0]?.score} isScored={isScored} index={1} />
                    </TabsContent>
                    <TabsContent value="score2" className="mt-6">
                        <ScoreTab score={scores[1]?.score} isScored={isScored} index={2} />
                    </TabsContent>
                    <TabsContent value="score3" className="mt-6">
                        <ScoreTab score={scores[2]?.score} isScored={isScored} index={3} />
                    </TabsContent>
                    </Tabs>
                </CardContent>
                <CardFooter>
                    {submission.status !== 'Scored' && <Button className="w-full">Save Scores</Button>}
                </CardFooter>
                </Card>
            </div>
        </div>
    </div>
  );
}
