import { submissions, tasks, users } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Score, ScoreRecord } from '@/lib/types';

export default function OperatorDashboard() {

  const getApprentice = (id: string) => users.find(u => u.id === id);
  const getTask = (id: string) => tasks.find(t => t.id === id);
  const getScorer = (id: string | undefined) => users.find(u => u.id === id);

  const calculateTotalScore = (score: Score) => {
    if (!score) return 0;
    return Object.values(score).reduce((sum: number, val) => sum + (val as number), 0);
  }

  const getAverageScore = (scores: ScoreRecord[] | undefined) => {
    if (!scores || scores.length === 0) return 'N/A';
    const validScores = scores.filter(s => s.scorerId);
    if(validScores.length === 0) return 'N/A';
    const total = validScores.reduce((acc, record) => acc + calculateTotalScore(record.score), 0);
    const average = total / validScores.length;
    return `${average.toFixed(1)} / 50`;
  }

  const getScorers = (scores: ScoreRecord[] | undefined) => {
    if (!scores || scores.length === 0) return 'Not Assigned';
    const scorerNames = scores.map(record => getScorer(record.scorerId)?.name).filter(Boolean);
    if (scorerNames.length === 0) return 'Not Assigned';
    return scorerNames.join(', ');
  }

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">Operator Dashboard</h1>
      <p className="text-muted-foreground mb-8">Overview of all program submissions and scores.</p>
      
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Apprentice</TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Scorers</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Avg Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map(sub => {
              const apprentice = getApprentice(sub.apprenticeId);
              const task = getTask(sub.taskId);

              return (
                <TableRow key={sub.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={apprentice?.avatar} alt={apprentice?.name} />
                        <AvatarFallback>{apprentice?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{apprentice?.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{task?.title}</TableCell>
                  <TableCell>{getScorers(sub.scores)}</TableCell>
                  <TableCell>
                    <Badge variant={sub.status === 'Scored' ? 'default' : (sub.status === 'Scoring in Progress' ? 'secondary' : 'outline')}>
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {sub.scores && sub.scores.filter(s=>s.scorerId).length > 0 ? (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger>{getAverageScore(sub.scores)}</TooltipTrigger>
                                <TooltipContent>
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                                        {sub.scores.filter(s => s.scorerId).map((record, index) => (
                                          <>
                                            <span className='col-span-2 font-bold'>Score {index + 1} ({getScorer(record.scorerId)?.name}): {calculateTotalScore(record.score)}</span>
                                          </>
                                        ))}
                                    </div>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    ) : 'N/A'}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
