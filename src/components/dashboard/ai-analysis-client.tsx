'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Lightbulb, Zap, TrendingUp } from "lucide-react";
import { getAnalysis } from "@/app/actions";
import type { AnalyzeTaskSubmissionsOutput } from '@/ai/flows/analyze-task-submissions';
import { Skeleton } from '../ui/skeleton';

export function AIAnalysisClient() {
  const [analysis, setAnalysis] = useState<AnalyzeTaskSubmissionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    const result = await getAnalysis();
    if (result.success && result.data) {
      setAnalysis(result.data);
    } else {
      setError(result.error || 'An unexpected error occurred.');
    }
    setIsLoading(false);
  };

  const renderLoadingState = () => (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader><Skeleton className="h-8 w-48" /></CardHeader>
        <CardContent><Skeleton className="h-24 w-full" /></CardContent>
      </Card>
      <Card>
        <CardHeader><Skeleton className="h-8 w-48" /></CardHeader>
        <CardContent><Skeleton className="h-24 w-full" /></CardContent>
      </Card>
      <Card>
        <CardHeader><Skeleton className="h-8 w-48" /></CardHeader>
        <CardContent><Skeleton className="h-24 w-full" /></CardContent>
      </Card>
      <Card>
        <CardHeader><Skeleton className="h-8 w-48" /></CardHeader>
        <CardContent><Skeleton className="h-24 w-full" /></CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-6">
      <Card className="text-center p-8 bg-gradient-to-br from-background via-purple-50 to-indigo-100">
        <CardHeader>
          <div className="flex justify-center mb-4">
              <BrainCircuit className="h-12 w-12 text-accent" />
          </div>
          <CardTitle className="text-2xl font-bold">AI-Powered Submission Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            Leverage generative AI to analyze apprentice submissions. Identify trends, strengths, weaknesses, and get suggestions for targeted feedback.
          </p>
          <Button onClick={handleAnalyze} disabled={isLoading} size="lg">
            {isLoading ? 'Analyzing...' : 'Analyze Submissions'}
          </Button>
        </CardContent>
      </Card>

      {isLoading && renderLoadingState()}

      {error && <p className="text-red-500">{error}</p>}

      {analysis && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <TrendingUp className="w-6 h-6 text-accent" />
                <CardTitle>Overall Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{analysis.overallTrends}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Zap className="w-6 h-6 text-green-500" />
                <CardTitle>Strengths</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{analysis.strengths}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Zap className="w-6 h-6 text-red-500 rotate-180" />
                <CardTitle>Weaknesses</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{analysis.weaknesses}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-500" />
                <CardTitle>Suggested Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{analysis.suggestedFeedback}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
