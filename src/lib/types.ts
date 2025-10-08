
export type Role = "Orchestrator" | "Operator" | "Apprentice";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  password?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  file?: File;
  fileUrl?: string;
  linkUrl?: string;
  deadline: string;
  status: "Pending" | "In Progress" | "Completed";
}

export interface Submission {
  id: string;
  taskId: string;
  apprenticeId: string;
  submittedAt: string;
  file?: File;
  fileUrl?: string;
  content?: string;
  status: "Submitted" | "Reviewed";
}

export interface Announcement {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  attachmentUrl?: string;
}

export interface Message {
    id: string;
    senderId: string;
    recipientId: string; // For direct messages
    content: string;
    createdAt: string;
}
