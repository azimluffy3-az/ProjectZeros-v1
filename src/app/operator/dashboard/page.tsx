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

export default function OperatorDashboard() {

  const getApprentice = (id: string) => users.find(u => u.id === id);
  const getTask = (id: string) => tasks.find(t => t.id === id);
  const getScorer = (id: string | undefined) => users.find(u => u.id === id);

  const calculateTotalScore = (score: any) => {
    if (!score) return 'N/A';
    return Object.values(score).reduce((sum: number, val) => sum + (val as number), 0);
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
              <TableHead>Scorer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map(sub => {
              const apprentice = getApprentice(sub.apprenticeId);
              const task = getTask(sub.taskId);
              const scorer = getScorer(sub.scorerId);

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
                  <TableCell>{scorer?.name ?? 'Not Assigned'}</TableCell>
                  <TableCell>
                    <Badge variant={sub.status === 'Scored' ? 'default' : 'secondary'}>
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {sub.score ? (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger>{calculateTotalScore(sub.score)} / 50</TooltipTrigger>
                                <TooltipContent>
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                                        <span>Depth:</span><span className="font-bold">{sub.score.depth}</span>
                                        <span>Relevance:</span><span className="font-bold">{sub.score.relevance}</span>
                                        <span>Applicability:</span><span className="font-bold">{sub.score.applicability}</span>
                                        <span>Authenticity:</span><span className="font-bold">{sub.score.authenticity}</span>
                                        <span>Packaging:</span><span className="font-bold">{sub.score.packaging}</span>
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
