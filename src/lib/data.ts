import type { User, Task, Submission } from '@/lib/types';

export const users: User[] = [
  { id: 'user-1', name: 'Prafulla', email: 'admin@gmail.com', avatar: 'https://picsum.photos/seed/1/100/100', role: 'Orchestrator' },
  { id: 'user-2', name: 'Bob', email: 'operator@gmail.com', avatar: 'https://picsum.photos/seed/2/100/100', role: 'Operator' },
  { id: 'user-3', name: 'Charlie', email: 'scorer@gmail.com', avatar: 'https://picsum.photos/seed/3/100/100', role: 'Scorer' },
  { id: 'user-4', name: 'David', email: 'apprentice1@gmail.com', avatar: 'https://picsum.photos/seed/4/100/100', role: 'Apprentice' },
  { id: 'user-5', name: 'Eve', email: 'apprentice2@gmail.com', avatar: 'https://picsum.photos/seed/5/100/100', role: 'Apprentice' },
  { id: 'user-6', name: 'Krishna Sai', email: 'krishnasai@gmail.com', avatar: 'https://picsum.photos/seed/6/100/100', role: 'Apprentice' },
  { id: 'user-7', name: 'Vignesh Nayar', email: 'vigneshnayar@gmail.com', avatar: 'https://picsum.photos/seed/7/100/100', role: 'Apprentice' },
  { id: 'user-8', name: 'Abdullakhan Patan', email: 'abdullakhanpatan@gmail.com', avatar: 'https://picsum.photos/seed/8/100/100', role: 'Apprentice' },
  { id: 'user-9', name: 'Akshaya Gayatri', email: 'akshayagayatri@gmail.com', avatar: 'https://picsum.photos/seed/9/100/100', role: 'Apprentice' },
  { id: 'user-10', name: 'Meghana', email: 'meghana@gmail.com', avatar: 'https://picsum.photos/seed/10/100/100', role: 'Apprentice' },
  { id: 'user-11', name: 'Ayush Purohit', email: 'ayushpurohit@gmail.com', avatar: 'https://picsum.photos/seed/11/100/100', role: 'Apprentice' },
  { id: 'user-12', name: 'Aditya Patel', email: 'adityapatel@gmail.com', avatar: 'https://picsum.photos/seed/12/100/100', role: 'Apprentice' },
  { id: 'user-13', name: 'Parimi Anil Babu', email: 'parimianilbabu@gmail.com', avatar: 'https://picsum.photos/seed/13/100/100', role: 'Apprentice' },
  { id: 'user-14', name: 'Narendran', email: 'narendran@gmail.com', avatar: 'https://picsum.photos/seed/14/100/100', role: 'Apprentice' },
  { id: 'user-15', name: 'Azim Ahamed', email: 'azimahamed@gmail.com', avatar: 'https://picsum.photos/seed/15/100/100', role: 'Apprentice' },
  { id: 'user-16', name: 'Ramkumar', email: 'ramkumar@gmail.com', avatar: 'https://picsum.photos/seed/16/100/100', role: 'Apprentice' },
  { id: 'user-17', name: 'Sreekar', email: 'sreekar@gmail.com', avatar: 'https://picsum.photos/seed/17/100/100', role: 'Apprentice' },
  { id: 'user-18', name: 'Vyshnavi', email: 'vyshnavi@gmail.com', avatar: 'https://picsum.photos/seed/18/100/100', role: 'Apprentice' },
  { id: 'user-19', name: 'Manchu Sana', email: 'manchusana@gmail.com', avatar: 'https://picsum.photos/seed/19/100/100', role: 'Apprentice' },
  { id: 'user-20', name: 'Santhi Murthy', email: 'santhimurthy@gmail.com', avatar: 'https://picsum.photos/seed/20/100/100', role: 'Apprentice' },
  { id: 'user-21', name: 'Sowjanya MR', email: 'sowjanyamr@gmail.com', avatar: 'https://picsum.photos/seed/21/100/100', role: 'Apprentice' },
  { id: 'user-22', name: 'Banala Deekshitha', email: 'banaladeekshitha@gmail.com', avatar: 'https://picsum.photos/seed/22/100/100', role: 'Apprentice' },
  { id: 'user-23', name: 'Badam Vaishnavi Reddy', email: 'badamvaishnavireddy@gmail.com', avatar: 'https://picsum.photos/seed/23/100/100', role: 'Apprentice' },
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
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Pending',
  },
  {
    id: 'task-3',
    title: 'Prototype UI/UX Design',
    description: 'Design a high-fidelity prototype for the new mobile app feature. Submit the Figma link for review.',
    linkUrl: 'https://figma.com',
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Completed',
  },
];

export const submissions: Submission[] = [
  {
    id: 'sub-1',
    taskId: 'task-3',
    apprenticeId: 'user-4',
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    content: 'https://www.figma.com/file/project_id_1',
    status: 'Scored',
    scorerId: 'user-3',
    score: {
      depth: 8,
      relevance: 9,
      applicability: 7,
      authenticity: 8,
      packaging: 9,
    },
  },
  {
    id: 'sub-2',
    taskId: 'task-3',
    apprenticeId: 'user-5',
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    content: 'https://www.figma.com/file/project_id_2',
    status: 'Submitted',
  },
  {
    id: 'sub-3',
    taskId: 'task-1',
    apprenticeId: 'user-4',
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    fileUrl: '/path/to/submission.pdf',
    status: 'Submitted',
  },
];
