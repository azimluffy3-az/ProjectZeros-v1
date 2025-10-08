
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PlusCircle, Calendar as CalendarIcon } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format, parse } from "date-fns";
import type { Task } from "@/lib/types";

export function CreateTaskForm({ onAddTask }: { onAddTask: (task: Task) => void }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState<Date>();
    const [taskFile, setTaskFile] = useState<File | null>(null);
    const [inputValue, setInputValue] = useState("");
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleDateSelect = (selectedDate: Date | undefined) => {
        setDate(selectedDate);
        if (selectedDate) {
            setInputValue(format(selectedDate, "PPP"));
        }
        setIsPopoverOpen(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        try {
            const parsedDate = parse(e.target.value, "PPP", new Date());
            if (!isNaN(parsedDate.getTime())) {
                setDate(parsedDate);
            } else {
                setDate(undefined);
            }
        } catch (error) {
            setDate(undefined);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description || !date) {
            alert('Please fill out all fields.');
            return;
        }

        let fileUrl: string | undefined;
        if (taskFile) {
            fileUrl = URL.createObjectURL(taskFile);
        }

        const newTask: Task = {
            id: `task-${Date.now()}`,
            title,
            description,
            deadline: date.toISOString(),
            status: 'In Progress',
            file: taskFile || undefined,
            fileUrl: fileUrl,
        };
        onAddTask(newTask);
        
        // Reset form and close dialog
        setTitle('');
        setDescription('');
        setDate(undefined);
        setInputValue('');
        setTaskFile(null);
        setIsDialogOpen(false);
    };


  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
            <DialogHeader>
            <DialogTitle>Create New Task</DialogTitle>
            <DialogDescription>
                Fill in the details below to assign a new task to apprentices.
            </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                Title
                </Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="description" className="text-right pt-2">
                Description
                </Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="deadline" className="text-right">
                Deadline
                </Label>
                <div className="col-span-3 relative">
                    <Input
                        id="deadline"
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        onFocus={() => setIsPopoverOpen(true)}
                        placeholder="Select or type a date"
                        className="pr-10"
                        required
                    />
                    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                                aria-label="Pick a date"
                                type="button"
                            >
                                <CalendarIcon className="h-4 w-4" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={handleDateSelect}
                                disabled={(date) => {
                                    const today = new Date();
                                    today.setHours(0, 0, 0, 0);
                                    return date < today;
                                }}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className="text-right">
                File
                </Label>
                <Input id="file" type="file" className="col-span-3" onChange={(e) => setTaskFile(e.target.files ? e.target.files[0] : null)} />
            </div>
            </div>
            <DialogFooter>
            <Button type="submit">Create Task</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
