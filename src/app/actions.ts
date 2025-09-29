
'use server';

import { analyzeTaskSubmissions, type AnalyzeTaskSubmissionsOutput } from '@/ai/flows/analyze-task-submissions';
import { submissions, tasks, users } from '@/lib/data';

type AnalysisResult = {
  success: boolean;
  data?: AnalyzeTaskSubmissionsOutput;
  error?: string;
};

export async function getAnalysis(): Promise<AnalysisResult> {
  try {
    const enrichedSubmissions = submissions.map(sub => {
      const apprentice = users.find(u => u.id === sub.apprenticeId);
      const task = tasks.find(t => t.id === sub.taskId);
      return {
        ...sub,
        apprenticeName: apprentice?.name,
        taskTitle: task?.title,
      };
    });

    const submissionsData = JSON.stringify(enrichedSubmissions, null, 2);
    
    const analysis = await analyzeTaskSubmissions({ submissionsData });
    
    return { success: true, data: analysis };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to analyze submissions: ${errorMessage}` };
  }
}
