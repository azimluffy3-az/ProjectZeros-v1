'use server';

/**
 * @fileOverview AI-powered analysis of task submissions for Program Orchestrators.
 *
 * - analyzeTaskSubmissions -  Analyzes task submissions to identify trends, strengths, and weaknesses among apprentices.
 * - AnalyzeTaskSubmissionsInput - The input type for the analyzeTaskSubmissions function.
 * - AnalyzeTaskSubmissionsOutput - The return type for the analyzeTaskSubmissions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTaskSubmissionsInputSchema = z.object({
  submissionsData: z.string().describe('JSON array of task submissions, including apprentice details, submission content, and scores.'),
});
export type AnalyzeTaskSubmissionsInput = z.infer<typeof AnalyzeTaskSubmissionsInputSchema>;

const AnalyzeTaskSubmissionsOutputSchema = z.object({
  overallTrends: z.string().describe('Summary of overall trends observed across all submissions.'),
  strengths: z.string().describe('Identified strengths of apprentices based on the submissions.'),
  weaknesses: z.string().describe('Identified weaknesses of apprentices based on the submissions.'),
  suggestedFeedback: z.string().describe('Suggestions for targeted feedback to improve apprentice performance.'),
});
export type AnalyzeTaskSubmissionsOutput = z.infer<typeof AnalyzeTaskSubmissionsOutputSchema>;

export async function analyzeTaskSubmissions(input: AnalyzeTaskSubmissionsInput): Promise<AnalyzeTaskSubmissionsOutput> {
  return analyzeTaskSubmissionsFlow(input);
}

const analyzeSubmissionsPrompt = ai.definePrompt({
  name: 'analyzeSubmissionsPrompt',
  input: {schema: AnalyzeTaskSubmissionsInputSchema},
  output: {schema: AnalyzeTaskSubmissionsOutputSchema},
  prompt: `You are an AI assistant designed to analyze task submissions from apprentices in the ZEROS program.

  Your goal is to identify overall trends, strengths, and weaknesses among the apprentices, and suggest targeted feedback to the Program Orchestrator.

  Analyze the following task submissions data (JSON format):
  {{{submissionsData}}}

  Provide the analysis in the following format:
  - Overall Trends: [A concise summary of the main trends observed]
  - Strengths: [Specific strengths demonstrated by the apprentices]
  - Weaknesses: [Specific weaknesses observed in the submissions]
  - Suggested Feedback: [Actionable feedback that the Program Orchestrator can provide to the apprentices]
  `,
});

const analyzeTaskSubmissionsFlow = ai.defineFlow(
  {
    name: 'analyzeTaskSubmissionsFlow',
    inputSchema: AnalyzeTaskSubmissionsInputSchema,
    outputSchema: AnalyzeTaskSubmissionsOutputSchema,
  },
  async input => {
    const {output} = await analyzeSubmissionsPrompt(input);
    return output!;
  }
);
