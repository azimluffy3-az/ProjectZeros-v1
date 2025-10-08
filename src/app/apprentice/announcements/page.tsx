
'use client';

import { useData } from '@/hooks/use-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Calendar } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function ApprenticeAnnouncementsPage() {
  const { data } = useData();
  const { announcements, users } = data;

  const getAuthor = (authorId: string) => users.find(u => u.id === authorId);

  useEffect(() => {
    localStorage.setItem('lastVisitedAnnouncements', new Date().toISOString());
  }, []);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Announcements</h1>
        <p className="text-muted-foreground">
          Stay updated with the latest news and communications from the Program Orchestrator.
        </p>
      </div>

      <div className="space-y-6">
        {announcements.map(announcement => {
          const author = getAuthor(announcement.authorId);
          return (
            <Card key={announcement.id} className="overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between bg-muted/50 p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={author?.avatar} />
                    <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{author?.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-xs pt-1">
                      <Calendar className="h-3 w-3" />
                      {formatDistanceToNow(new Date(announcement.createdAt), { addSuffix: true })}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <p className="text-sm whitespace-pre-wrap">{announcement.content}</p>
                {announcement.attachmentUrl && (
                  <Button variant="outline" size="sm" className="mt-4" asChild>
                    <a href={announcement.attachmentUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="mr-2" />
                      View Attachment
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
         {announcements.length === 0 && (
          <div className="text-center text-muted-foreground py-12">
            <p>No announcements yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
