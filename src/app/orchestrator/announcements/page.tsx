import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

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
          <form>
            <Textarea
              placeholder="Type your announcement here..."
              className="min-h-[150px]"
            />
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button>Send Announcement</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
