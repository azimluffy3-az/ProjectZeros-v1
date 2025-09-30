import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Paperclip, Send, FileText, User, Calendar, Trash2 } from 'lucide-react';
import { announcements, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format, formatDistanceToNow } from 'date-fns';

export default function AnnouncementsPage() {

  const getAuthor = (authorId: string) => users.find(u => u.id === authorId);

  return (
    <div className="container mx-auto p-4 md:p-6 grid gap-8">
       <div>
        <h1 className="text-3xl font-bold mb-2">Announcements</h1>
        <p className="text-muted-foreground">
            Broadcast messages to all program participants.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Create Announcement</CardTitle>
              <CardDescription>
                Your message will be sent to all apprentices, scorers, and operators.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <Textarea
                  placeholder="Type your announcement here..."
                  className="min-h-[150px]"
                />
                 <div className="space-y-2">
                    <Label htmlFor="file" className="flex items-center gap-2 cursor-pointer text-sm font-normal text-muted-foreground">
                        <Paperclip className="h-4 w-4" />
                        Attach a file (optional)
                    </Label>
                    <Input id="file" type="file" className="text-muted-foreground"/>
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <Send className="mr-2" />
                Send Announcement
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">History</h2>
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
                                <Button variant="ghost" size="icon" className="text-muted-foreground">
                                    <Trash2 className="h-4 w-4"/>
                                </Button>
                            </CardHeader>
                            <CardContent className="p-4">
                                <p className="text-sm">{announcement.content}</p>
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
            </div>
        </div>
      </div>
    </div>
  );
}
