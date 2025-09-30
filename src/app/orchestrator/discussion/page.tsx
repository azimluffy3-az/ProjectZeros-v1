
'use client';

import { useState, useEffect } from 'react';
import { messages as initialMessages, users } from '@/lib/data';
import type { Message, User } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

export default function OrchestratorDiscussionPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [selectedApprenticeId, setSelectedApprenticeId] = useState<string | null>(null);

    const apprentices = users.filter(u => u.role === 'Apprentice');
    const orchestrator = users.find(u => u.role === 'Orchestrator');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const userEmail = localStorage.getItem('userEmail');
            if (userEmail) {
                const user = users.find(u => u.email === userEmail);
                setCurrentUser(user || null);
            }
        }
    }, []);

    useEffect(() => {
        if (apprentices.length > 0 && !selectedApprenticeId) {
            setSelectedApprenticeId(apprentices[0].id);
        }
    }, [apprentices, selectedApprenticeId]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentUser || !selectedApprenticeId) return;

        const message: Message = {
            id: `msg-${Date.now()}`,
            senderId: currentUser.id,
            recipientId: selectedApprenticeId,
            content: newMessage,
            createdAt: new Date().toISOString(),
        };

        setMessages([...messages, message]);
        setNewMessage('');
    };

    const getUser = (userId: string) => users.find(u => u.id === userId);

    const conversations = apprentices.map(apprentice => {
        const lastMessage = [...messages]
            .reverse()
            .find(m => (m.senderId === apprentice.id && m.recipientId === currentUser?.id) || (m.senderId === currentUser?.id && m.recipientId === apprentice.id));
        return {
            apprentice,
            lastMessage: lastMessage?.content,
            lastMessageAt: lastMessage?.createdAt
        }
    }).sort((a, b) => {
        if (!a.lastMessageAt) return 1;
        if (!b.lastMessageAt) return -1;
        return new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime();
    });

    const selectedConversationMessages = messages.filter(msg => 
        (msg.senderId === selectedApprenticeId && msg.recipientId === currentUser?.id) ||
        (msg.senderId === currentUser?.id && msg.recipientId === selectedApprenticeId)
    );
    
    const selectedApprentice = apprentices.find(a => a.id === selectedApprenticeId);

    return (
        <div className="container mx-auto p-4 md:p-6">
             <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Discussion</h1>
                <p className="text-muted-foreground">
                    Communicate with apprentices and answer their questions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 h-[75vh]">
                <Card>
                    <CardHeader>
                        <CardTitle>Conversations</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="flex flex-col">
                            {conversations.map(({ apprentice, lastMessage, lastMessageAt }) => (
                                <button
                                    key={apprentice.id}
                                    onClick={() => setSelectedApprenticeId(apprentice.id)}
                                    className={cn(
                                        "flex items-center gap-3 p-3 text-left hover:bg-muted/50",
                                        selectedApprenticeId === apprentice.id && 'bg-muted'
                                    )}
                                >
                                    <Avatar className="h-10 w-10 border">
                                        <AvatarImage src={apprentice.avatar} />
                                        <AvatarFallback>{apprentice.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 truncate">
                                        <p className="font-semibold">{apprentice.name}</p>
                                        <p className="text-xs text-muted-foreground truncate">{lastMessage ?? 'No messages yet'}</p>
                                    </div>
                                    {lastMessageAt && (
                                        <p className="text-xs text-muted-foreground self-start">{formatDistanceToNow(new Date(lastMessageAt), { addSuffix: true })}</p>
                                    )}
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-0">
                        {selectedApprentice ? (
                             <div className="flex flex-col h-full">
                                <CardHeader className='border-b'>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10 border">
                                            <AvatarImage src={selectedApprentice.avatar} />
                                            <AvatarFallback>{selectedApprentice.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <CardTitle className="text-lg">{selectedApprentice.name}</CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                    {selectedConversationMessages.map((message) => {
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
                                            placeholder={`Message ${selectedApprentice.name}...`}
                                        />
                                        <Button type="submit" size="icon">
                                            <Send className="h-4 w-4" />
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                                Select a conversation to start chatting.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
