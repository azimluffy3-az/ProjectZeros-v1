
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { users as initialUsers, tasks as initialTasks, submissions as initialSubmissions, announcements as initialAnnouncements, messages as initialMessages } from '@/lib/data';

interface AppData {
  users: any[];
  tasks: any[];
  submissions: any[];
  announcements: any[];
  messages: any[];
  onboardedUsers: any[];
}

interface DataContextType {
  data: AppData;
  setData: (data: AppData) => void;
  isInitialized: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<AppData>({
    users: initialUsers,
    tasks: initialTasks,
    submissions: initialSubmissions,
    announcements: initialAnnouncements,
    messages: initialMessages,
    onboardedUsers: []
  });
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect runs only once on the client to initialize from localStorage
    try {
      const storedUsers = localStorage.getItem('users');
      const storedTasks = localStorage.getItem('tasks');
      const storedSubmissions = localStorage.getItem('submissions');
      const storedAnnouncements = localStorage.getItem('announcements');
      const storedMessages = localStorage.getItem('messages');
      const storedOnboardedUsers = localStorage.getItem('onboardedUsers');

      const loadedData = {
        users: storedUsers ? JSON.parse(storedUsers) : initialUsers,
        tasks: storedTasks ? JSON.parse(storedTasks) : initialTasks,
        submissions: storedSubmissions ? JSON.parse(storedSubmissions) : initialSubmissions,
        announcements: storedAnnouncements ? JSON.parse(storedAnnouncements) : initialAnnouncements,
        messages: storedMessages ? JSON.parse(storedMessages) : initialMessages,
        onboardedUsers: storedOnboardedUsers ? JSON.parse(storedOnboardedUsers) : [],
      };
      
      setDataState(loadedData);

      // Ensure localStorage is also up-to-date if it was empty
      if (!storedUsers) localStorage.setItem('users', JSON.stringify(initialUsers));
      if (!storedTasks) localStorage.setItem('tasks', JSON.stringify(initialTasks));
      if (!storedSubmissions) localStorage.setItem('submissions', JSON.stringify(initialSubmissions));
      if (!storedAnnouncements) localStorage.setItem('announcements', JSON.stringify(initialAnnouncements));
      if (!storedMessages) localStorage.setItem('messages', JSON.stringify(initialMessages));
      if (!storedOnboardedUsers) localStorage.setItem('onboardedUsers', JSON.stringify([]));

    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      // If parsing fails, stick with initial data
      setDataState({
        users: initialUsers,
        tasks: initialTasks,
        submissions: initialSubmissions,
        announcements: initialAnnouncements,
        messages: initialMessages,
        onboardedUsers: []
      });
    }

    setIsInitialized(true);
  }, []);

  const setData = (newData: AppData) => {
    try {
      setDataState(newData);
      localStorage.setItem('users', JSON.stringify(newData.users));
      localStorage.setItem('tasks', JSON.stringify(newData.tasks));
      localStorage.setItem('submissions', JSON.stringify(newData.submissions));
      localStorage.setItem('announcements', JSON.stringify(newData.announcements));
      localStorage.setItem('messages', JSON.stringify(newData.messages));
      localStorage.setItem('onboardedUsers', JSON.stringify(newData.onboardedUsers));
    } catch (error) {
      console.error("Failed to save data to localStorage", error);
    }
  };

  return (
    <DataContext.Provider value={{ data, setData, isInitialized }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataContextType {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
