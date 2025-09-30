
'use client';

import { useState, useEffect } from 'react';
import { messages as initialMessages, users } from '@/lib/data';
import type { Message, User } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function OrchestratorDiscussionPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [selectedApprentice, setSelectedApprentice] = useState<string>('all');

    const apprentices = users.filter(u => u.role === 'Apprentice');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const userEmail = localStorage.getItem('userEmail');
            if (userEmail) {
                const user = users.find(u => u.email === userEmail);
                setCurrentUser(user || null);
            }
        }
    }, []);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentUser) return;

        const message: Message = {
            id: `msg-${Date.now()}`,
            senderId: currentUser.id,
            content: newMessage,
            createdAt: new Date().toISOString(),
        };

        setMessages([...messages, message]);
        setNewMessage('');
    };

    const getUser = (userId: string) => users.find(u => u.id === userId);

    const filteredMessages = messages.filter(msg => {
        if (selectedApprentice === 'all') return true;
        const sender = getUser(msg.senderId);
        return sender?.id === selectedApprentice || (sender?.role === 'Orchestrator' && messages.some(m => getUser(m.senderId)?.id === selectedApprentice));
    });

    return (
        <div className="container mx-auto p-4 md:p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                 <div>
                    <h1 className="text-3xl font-bold mb-2">Discussion</h1>
                    <p className="text-muted-foreground">
                        Communicate with apprentices and answer their questions.
                    </p>
                </div>
                <div className="mt-4 md:mt-0">
                     <Select value={selectedApprentice} onValueChange={setSelectedApprentice}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Apprentice" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Apprentices</SelectItem>
                            {apprentices.map(apprentice => (
                                <SelectItem key={apprentice.id} value={apprentice.id}>
                                    {apprentice.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="flex flex-col h-[70vh]">
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {filteredMessages.map((message) => {
                                const sender = getUser(message.senderId);
                                const isCurrentUser = sender?.id === currentUser?.id;
                                return (
                                    <div
                                        key={message.id}
                                        className={cn(
                                            'flex items-end gap-3',
                                            isCurrentUser ? 'justify-end' : 'justify-start'
                                        )}
                                    >
                                        {!isCurrentUser && (
                                            <Avatar className="h-9 w-9 border">
                                                <AvatarImage src={sender?.avatar} />
                                                <AvatarFallback>{sender?.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div
                                            className={cn(
                                                'max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-3',
                                                isCurrentUser
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted'
                                            )}
                                        >
                                            {!isCurrentUser && <p className="font-bold text-sm mb-1">{sender?.name}</p>}
                                            <p className="text-sm">{message.content}</p>
                                            <p className={cn(
                                                "text-xs mt-2",
                                                 isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground"
                                                 )}>
                                                {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
                                            </p>
                                        </div>
                                         {isCurrentUser && (
                                            <Avatar className="h-9 w-9 border">
                                                <AvatarImage src={sender?.avatar} />
                                                <AvatarFallback>{sender?.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        <div className="p-4 bg-background border-t">
                            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                                <Input
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type your message..."
                                />
                                <Button type="submit" size="icon">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
