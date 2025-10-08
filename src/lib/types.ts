
export type Role = "Orchestrator" | "Operator" | "Scorer" | "Apprentice";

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
  fileUrl?: string;
  linkUrl?: string;
  deadline: string;
  status: "Pending" | "In Progress" | "Completed";
}

export interface Score {
  depth: number;
  relevance: number;
  applicability: number;
  authenticity: number;
  packaging: number;
}

export interface ScoreRecord {
  scorerId: string;
  score: Score;
}

export interface Submission {
  id: string;
  taskId: string;
  apprenticeId: string;
  submittedAt: string;
  fileUrl?: string;
  content?: string;
  status: "Submitted" | "Scoring in Progress" | "Scored";
  scores?: ScoreRecord[];
  scorerId?: string; // Keep for now for compatibility, can be removed later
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
