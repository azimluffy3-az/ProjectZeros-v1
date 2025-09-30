
import type { User, Task, Submission, Announcement, Message } from '@/lib/types';

export const users: User[] = [
  { id: 'user-1', name: 'Prafulla', email: 'admin@gmail.com', avatar: 'https://picsum.photos/seed/1/100/100', role: 'Orchestrator' },
  { id: 'user-2', name: 'Bob', email: 'operator@gmail.com', avatar: 'https://picsum.photos/seed/2/100/100', role: 'Operator' },
  { id: 'user-3', name: 'Charlie', email: 'scorer@gmail.com', avatar: 'https://picsum.photos/seed/3/100/100', role: 'Scorer' },
  { id: 'user-4', name: 'Kishore', email: 'kishore@gmail.com', password: '123456', avatar: 'https://picsum.photos/seed/24/100/100', role: 'Scorer' },
  { id: 'user-5', name: 'Saran', email: 'saran@gmail.com', password: '123456', avatar: 'https://picsum.photos/seed/25/100/100', role: 'Scorer' },
  { id: 'user-6', name: 'Sowmiya', email: 'sowmiya@gmail.com', password: '123456', avatar: 'https://picsum.photos/seed/26/100/100', role: 'Scorer' },
  { id: 'user-7', name: 'Kawya', email: 'kawya@gmail.com', password: '123456', avatar: 'https://picsum.photos/seed/27/100/100', role: 'Scorer' },
  { id: 'emp-1', name: 'David', email: 'apprentice1@gmail.com', avatar: 'https://picsum.photos/seed/4/100/100', role: 'Apprentice' },
  { id: 'emp-2', name: 'Eve', email: 'apprentice2@gmail.com', avatar: 'https://picsum.photos/seed/5/100/100', role: 'Apprentice' },
  { id: 'emp-3', name: 'Krishna Sai', email: 'krishnasai@gmail.com', avatar: 'https://picsum.photos/seed/6/100/100', role: 'Apprentice' },
  { id: 'emp-4', name: 'Vignesh Nayar', email: 'vigneshnayar@gmail.com', avatar: 'https://picsum.photos/seed/7/100/100', role: 'Apprentice' },
  { id: 'emp-5', name: 'Abdullakhan Patan', email: 'abdullakhanpatan@gmail.com', avatar: 'https://picsum.photos/seed/8/100/100', role: 'Apprentice' },
  { id: 'emp-6', name: 'Akshaya Gayatri', email: 'akshayagayatri@gmail.com', avatar: 'https://picsum.photos/seed/9/100/100', role: 'Apprentice' },
  { id: 'emp-7', name: 'Meghana', email: 'meghana@gmail.com', avatar: 'https://picsum.photos/seed/10/100/100', role: 'Apprentice' },
  { id: 'emp-8', name: 'Ayush Purohit', email: 'ayushpurohit@gmail.com', avatar: 'https://picsum.photos/seed/11/100/100', role: 'Apprentice' },
  { id: 'emp-9', name: 'Aditya Patel', email: 'adityapatel@gmail.com', avatar: 'https://picsum.photos/seed/12/100/100', role: 'Apprentice' },
  { id: 'emp-10', name: 'Parimi Anil Babu', email: 'parimianilbabu@gmail.com', avatar: 'https://picsum.photos/seed/13/100/100', role: 'Apprentice' },
  { id: 'emp-11', name: 'Narendran', email: 'narendran@gmail.com', avatar: 'https://picsum.photos/seed/14/100/100', role: 'Apprentice' },
  { id: 'emp-12', name: 'Azim Ahamed', email: 'azimahamed@gmail.com', avatar: 'https://picsum.photos/seed/15/100/100', role: 'Apprentice' },
  { id: 'emp-13', name: 'Ramkumar', email: 'ramkumar@gmail.com', avatar: 'https://picsum.photos/seed/16/100/100', role: 'Apprentice' },
  { id: 'emp-14', name: 'Sreekar', email: 'sreekar@gmail.com', avatar: 'https://picsum.photos/seed/17/100/100', role: 'Apprentice' },
  { id: 'emp-15', name: 'Vyshnavi', email: 'vyshnavi@gmail.com', avatar: 'https://picsum.photos/seed/18/100/100', role: 'Apprentice' },
  { id: 'emp-16', name: 'Manchu Sana', email: 'manchusana@gmail.com', avatar: 'https://picsum.photos/seed/19/100/100', role: 'Apprentice' },
  { id: 'emp-17', name: 'Santhi Murthy', email: 'santhimurthy@gmail.com', avatar: 'https://picsum.photos/seed/20/100/100', role: 'Apprentice' },
  { id: 'emp-18', name: 'Sowjanya MR', email: 'sowjanyamr@gmail.com', avatar: 'https://picsum.photos/seed/21/100/100', role: 'Apprentice' },
  { id: 'emp-19', name: 'Banala Deekshitha', email: 'banaladeekshitha@gmail.com', avatar: 'https://picsum.photos/seed/22/100/100', role: 'Apprentice' },
  { id: 'emp-20', name: 'Badam Vaishnavi Reddy', email: 'badamvaishnavireddy@gmail.com', avatar: 'https://picsum.photos/seed/23/100/100', role: 'Apprentice' },
];

export const tasks: Task[] = [
    {
    id: 'task-1',
    title: 'Market Research Analysis',
    description: 'Conduct a thorough market research on the a new emerging technology. Prepare a presentation summarizing your findings. Focus on market size, key players, and potential opportunities.',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'In Progress',
  },
  {
    id: 'task-2',
    title: 'Competitor SWOT Analysis',
    description: 'Perform a SWOT analysis on our top 3 competitors. The deliverable should be a detailed report with actionable insights.',
    deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Pending',
  },
  {
    id: 'task-3',
    title: 'Prototype UI/UX Design',
    description: 'Design a high-fidelity prototype for the new mobile app feature. Submit the Figma link for review.',
    linkUrl: 'https://figma.com',
    deadline: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Completed',
  },
    {
    id: 'task-4',
    title: 'Backend API Development',
    description: 'Develop the initial backend API for user authentication. The deliverable should be a link to the public GitHub repository.',
    deadline: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Completed',
  },
  {
    id: 'task-5',
    title: 'Database Schema Design',
    description: 'Design the database schema for the project. Submit an ERD diagram.',
    deadline: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Completed',
  }
];

const apprentices = users.filter(u => u.role === 'Apprentice');
export const submissions: Submission[] = [];

// Create submissions for each apprentice
apprentices.forEach((apprentice, index) => {
    // Task for "In Progress" status - NO submission
    // Task for "Pending" status (deadline over, not submitted) - NO submission record

    // Task for "Completed" status (submitted, fully scored)
    submissions.push({
        id: `sub-${apprentice.id}-task-3`,
        taskId: 'task-3',
        apprenticeId: apprentice.id,
        submittedAt: new Date(Date.now() - (12 + index) * 24 * 60 * 60 * 1000).toISOString(),
        content: `https://www.figma.com/file/project_id_${apprentice.id}`,
        status: 'Scored',
        scores: [
            { scorerId: 'user-3', score: { depth: 7 + (index % 3), relevance: 8, applicability: 7, authenticity: 8, packaging: 9 } },
            { scorerId: 'user-4', score: { depth: 8, relevance: 7 + (index % 4), applicability: 8, authenticity: 7, packaging: 8 } },
            { scorerId: 'user-5', score: { depth: 9, relevance: 9, applicability: 6 + (index % 5), authenticity: 9, packaging: 7 } },
        ],
    });

    // Task for "Scoring in Progress" status (1 scorer)
     submissions.push({
        id: `sub-${apprentice.id}-task-4`,
        taskId: 'task-4',
        apprenticeId: apprentice.id,
        submittedAt: new Date(Date.now() - (6 + index) * 24 * 60 * 60 * 1000).toISOString(),
        content: `https://github.com/repo/backend-api/${apprentice.id}`,
        status: 'Scoring in Progress',
        scores: [
            { scorerId: 'user-3', score: { depth: 8, relevance: 7, applicability: 9, authenticity: 6, packaging: 8 } },
            { scorerId: '', score: { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 } },
            { scorerId: '', score: { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 } },
        ]
    });
    
    // Task for "Scoring in Progress" status (2 scorers)
     submissions.push({
        id: `sub-${apprentice.id}-task-5`,
        taskId: 'task-5',
        apprenticeId: apprentice.id,
        submittedAt: new Date(Date.now() - (7 + index) * 24 * 60 * 60 * 1000).toISOString(),
        content: `https://diagram.net/erd/${apprentice.id}`,
        status: 'Scoring in Progress',
        scores: [
            { scorerId: 'user-4', score: { depth: 7, relevance: 9, applicability: 8, authenticity: 8, packaging: 7 } },
            { scorerId: 'user-5', score: { depth: 9, relevance: 8, applicability: 7, authenticity: 9, packaging: 8 } },
            { scorerId: '', score: { depth: 5, relevance: 5, applicability: 5, authenticity: 5, packaging: 5 } },
        ]
    });
});


export const announcements: Announcement[] = [
  {
    id: 'ann-1',
    authorId: 'user-1',
    content: 'Reminder: The deadline for the "Market Research Analysis" task is this Friday. Please make sure to submit your work on time.',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ann-2',
    authorId: 'user-1',
    content: 'A new task "Competitor SWOT Analysis" has been assigned. Please check your dashboards for details. The attached document contains useful resources.',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    attachmentUrl: '/path/to/swot-resources.pdf',
  },
    {
    id: 'ann-3',
    authorId: 'user-1',
    content: 'Welcome to the ZEROS program! We are excited to have you on board. Your first task will be assigned shortly.',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  }
];

export const messages: Message[] = [
    {
        id: 'msg-1',
        senderId: 'emp-1',
        recipientId: 'user-1',
        content: 'I have a question about the Market Research task. Can you clarify the scope of "emerging technology"?',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'msg-2',
        senderId: 'user-1',
        recipientId: 'emp-1',
        content: 'Great question. For this task, please focus on technologies that have gained significant traction in the last 12-18 months. Think AI, blockchain, or quantum computing.',
        createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'msg-3',
        senderId: 'emp-1',
        recipientId: 'user-1',
        content: 'That helps, thanks! I will focus on AI then.',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'msg-4',
        senderId: 'emp-4',
        recipientId: 'user-1',
        content: 'Hello, I\'m having trouble accessing the figma link for the UI/UX design task.',
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    },
];

