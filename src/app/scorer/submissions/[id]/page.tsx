
'use client';

import { submissions, tasks, users } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { format } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState, useEffect } from 'react';
import type { Score, ScoreRecord, User } from '@/lib/types';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const scoringMetrics = [
    { id: 'depth', label: 'Depth Score' },
    { id: 'relevance', label: 'Relevance Score' },
    { id: 'applicability', label: 'Applicability' },
    { id: 'authenticity', label: 'Authenticity/Novelty' },
    { id: 'packaging', label: 'Packaging' },
];

function ScoreTab({
    score,
    isScored,
    onScoreChange,
  }: {
    score: Score;
    isScored: boolean;
    onScoreChange: (metricId: string, value: number) => void;
  }) {

    const handleSliderChange = (metricId: string, value: number[]) => {
        onScoreChange(metricId, value[0]);
    };
    
    return (
        <div className="space-y-8">
            {scoringMetrics.map(metric => (
              <div key={metric.id} className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor={`${metric.id}`}>{metric.label}</Label>
                    <span className="text-lg font-bold w-12 text-center">{score[metric.id as keyof Score]}</span>
                </div>
                <Slider
                  id={`${metric.id}`}
                  value={[score[metric.id as keyof Score]]}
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
    const { toast } = useToast();
    const id = params.id as string;
    const submission = submissions.find(s => s.id === id);

    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
      setIsClient(true);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const userEmail = localStorage.getItem('userEmail');
            if (userEmail) {
                const user = users.find(u => u.email === userEmail);
                setCurrentUser(user || null);
            }
        }
    }, []);

    const initialScores = submission?.scores || [
        { scorerId: '', score: { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 } },
        { scorerId: '', score: { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 } },
        { scorerId: '', score: { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 } },
    ];
    
    const [scores, setScores] = useState<ScoreRecord[]>(initialScores);
    const [activeTab, setActiveTab] = useState('score0');

    useEffect(() => {
        if (currentUser && submission) {
            const userScoreIndex = submission.scores?.findIndex(s => s.scorerId === currentUser.id);
            if (userScoreIndex !== -1) {
                setActiveTab(`score${userScoreIndex}`);
            } else {
                 const firstUnassigned = submission.scores?.findIndex(s => !s.scorerId);
                 if (firstUnassigned !== -1) {
                    setActiveTab(`score${firstUnassigned}`);
                 }
            }
        }
    }, [currentUser, submission]);

    if (!submission) return <div>Submission not found</div>;

    const task = tasks.find(t => t.id === submission.taskId);
    const apprentice = users.find(u => u.id === submission.apprenticeId);
    
    const isFullyScoredByOthers = submission.status === 'Scored';
    const userHasScored = currentUser ? !!submission.scores?.find(s => s.scorerId === currentUser.id) : false;
    const canSubmit = !isFullyScoredByOthers && !userHasScored;


    const handleScoreChange = (tabIndex: number, metricId: string, value: number) => {
        const newScores = [...scores];
        newScores[tabIndex] = {
            ...newScores[tabIndex],
            score: {
                ...newScores[tabIndex].score,
                [metricId]: value,
            }
        };
        setScores(newScores);
    };

    const handleSaveScores = () => {
        if (!currentUser) {
            toast({ title: 'Error', description: 'Could not identify scorer.', variant: 'destructive' });
            return;
        }

        const submissionIndex = submissions.findIndex(s => s.id === id);
        if (submissionIndex === -1) {
            toast({ title: 'Error', description: 'Submission not found.', variant: 'destructive' });
            return;
        }

        const submissionToUpdate = submissions[submissionIndex];

        // Prevent a user from scoring the same task twice
        if (submissionToUpdate.scores?.find(s => s.scorerId === currentUser.id)) {
             toast({
                title: 'Already Scored',
                description: `You have already scored this submission.`,
                variant: 'destructive',
            });
            return;
        }
        
        const tabIndex = parseInt(activeTab.replace('score', ''));
        const currentScores = submissionToUpdate.scores || [];
        
        // Check if another scorer has already taken this slot since page load
        if (currentScores[tabIndex].scorerId && currentScores[tabIndex].scorerId !== currentUser.id) {
            toast({
                title: 'Slot taken',
                description: `This scoring slot has just been completed by another scorer. Please choose another slot.`,
                variant: 'destructive',
            });
            // Re-fetch or update state from submission data to show latest state
            setScores(currentScores);
            return;
        }

        const updatedScores = [...currentScores];
        updatedScores[tabIndex] = {
            scorerId: currentUser.id,
            score: scores[tabIndex].score
        };
        
        submissions[submissionIndex].scores = updatedScores;
        
        const filledScoresCount = updatedScores.filter(s => s.scorerId).length;
        
        if (filledScoresCount === (submissionToUpdate.scores?.length || 3)) {
             submissions[submissionIndex].status = 'Scored';
        } else if (filledScoresCount > 0) {
            submissions[submissionIndex].status = 'Scoring in Progress';
        }

        toast({
            title: 'Scores Saved!',
            description: `Your scores for ${apprentice?.name}'s submission have been saved successfully.`,
        });

        router.push('/scorer/dashboard');
    };

    const getScorerName = (scorerId: string) => {
        if (!scorerId) return "Unassigned";
        if (scorerId === currentUser?.id) return "Your Score";
        return users.find(u => u.id === scorerId)?.name || "Scorer";
    };

    const isTabDisabled = (scoreRecord: ScoreRecord) => {
      if (!scoreRecord.scorerId) return false; // Unassigned is never disabled
      if (isFullyScoredByOthers && scoreRecord.scorerId !== currentUser?.id) return true; // Fully scored, disable other tabs
      return false;
    }
    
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
                    {isClient ? <p>{format(new Date(submission.submittedAt), "PPPp")}</p> : <div className="h-5 w-48 bg-muted animate-pulse rounded" />}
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
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        {(submission.scores || []).map((scoreRecord, index) => (
                            <TabsTrigger key={index} value={`score${index}`} disabled={isTabDisabled(scoreRecord)}>
                                {getScorerName(scoreRecord.scorerId)}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    {(submission.scores || []).map((scoreRecord, index) => {
                        const isScoredByOther = !!scoreRecord.scorerId && scoreRecord.scorerId !== currentUser?.id;
                        const isThisScorersTab = scoreRecord.scorerId === currentUser?.id;
                        const canEdit = !isScoredByOther && !isFullyScoredByOthers;

                        return (
                             <TabsContent key={index} value={`score${index}`} className="mt-6">
                                <ScoreTab
                                    score={scores[index].score}
                                    isScored={!canEdit}
                                    onScoreChange={(metric, value) => handleScoreChange(index, metric, value)}
                                />
                            </TabsContent>
                        )
                    })}
                    </Tabs>
                </CardContent>
                <CardFooter>
                    {canSubmit && <Button className="w-full" onClick={handleSaveScores}>Save Scores</Button>}
                    {isFullyScoredByOthers && !userHasScored && (
                         <p className="w-full text-center text-sm text-muted-foreground">This submission has been fully scored.</p>
                    )}
                     {userHasScored && (
                         <p className="w-full text-center text-sm text-muted-foreground">You have already scored this submission.</p>
                    )}
                </CardFooter>
                </Card>
            </div>
        </div>
    </div>
  );
}

    