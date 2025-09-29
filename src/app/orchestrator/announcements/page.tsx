import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Paperclip } from 'lucide-react';

export default function AnnouncementsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-2">Announcements</h1>
      <p className="text-muted-foreground mb-8">
        Broadcast messages to all program participants.
      </p>

      <Card className="max-w-2xl mx-auto">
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
                <Label htmlFor="file" className="flex items-center gap-2 cursor-pointer">
                    <Paperclip className="h-4 w-4" />
                    Attach a file (optional)
                </Label>
                <Input id="file" type="file" />
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button>Send Announcement</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
