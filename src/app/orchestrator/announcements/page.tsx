
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Paperclip, Send, FileText, Calendar, Trash2 } from 'lucide-react';
import { useData } from '@/hooks/use-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import type { User, Announcement } from '@/lib/types';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


export default function AnnouncementsPage() {
  const { data, setData } = useData();
  const { users, announcements } = data;
  const { toast } = useToast();

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [content, setContent] = useState('');
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        const user = users.find(u => u.email === userEmail);
        setCurrentUser(user || null);
      }
    }
  }, [users]);


  const handleSendAnnouncement = () => {
    if (!content.trim() || !currentUser) {
      toast({
        title: 'Error',
        description: 'Announcement content cannot be empty.',
        variant: 'destructive',
      });
      return;
    }

    let fileUrl: string | undefined;
    if (file) {
      fileUrl = URL.createObjectURL(file);
    }
    
    const newAnnouncement: Announcement = {
      id: `ann-${Date.now()}`,
      authorId: currentUser.id,
      content,
      createdAt: new Date().toISOString(),
      attachmentUrl: fileUrl,
    };
    
    const updatedAnnouncements = [newAnnouncement, ...announcements];
    setData({ ...data, announcements: updatedAnnouncements });

    setContent('');
    setFile(null);

    toast({
      title: 'Announcement Sent',
      description: 'Your announcement has been broadcasted.',
    });
  };

  const handleDeleteAnnouncement = (announcementId: string) => {
    const updatedAnnouncements = announcements.filter(ann => ann.id !== announcementId);
    setData({ ...data, announcements: updatedAnnouncements });

    toast({
      title: 'Announcement Deleted',
      description: 'The announcement has been removed.',
    });
  };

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
                Your message will be sent to all apprentices.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  placeholder="Type your announcement here..."
                  className="min-h-[150px]"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
                 <div className="space-y-2">
                    <Label htmlFor="file" className="text-sm font-normal text-muted-foreground">
                        Attach a file (optional)
                    </Label>
                    <Input 
                      id="file" 
                      type="file" 
                      className="text-muted-foreground file:text-foreground"
                      onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                    />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleSendAnnouncement}>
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
                                 <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button variant="ghost" size="icon" className="text-muted-foreground">
                                          <Trash2 className="h-4 w-4"/>
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          This action cannot be undone. This will permanently delete the announcement.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteAnnouncement(announcement.id)}>
                                          Delete
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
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
            </div>
        </div>
      </div>
    </div>
  );
}
