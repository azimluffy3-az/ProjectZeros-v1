
import { AIAnalysisClient } from "@/components/dashboard/ai-analysis-client";

export default function AnalysisPage() {
  return (
    <div className="container mx-auto p-4 md:p-6">
        <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Submission Analysis</h1>
            <p className="text-muted-foreground">
                Use AI to get insights into apprentice performance and submission trends.
            </p>
        </div>
        <AIAnalysisClient />
    </div>
  )
}
