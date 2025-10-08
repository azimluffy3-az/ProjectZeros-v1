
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
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<AppData>({
    users: [],
    tasks: [],
    submissions: [],
    announcements: [],
    messages: [],
    onboardedUsers: []
  });
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect runs only once on the client
    
    // Force a fresh start for tasks and submissions by clearing them from localStorage
    localStorage.removeItem('tasks');
    localStorage.removeItem('submissions');

    const initialData = {
      users: JSON.parse(localStorage.getItem('users') || 'null') || initialUsers,
      tasks: JSON.parse(localStorage.getItem('tasks') || 'null') || initialTasks,
      submissions: JSON.parse(localStorage.getItem('submissions') || 'null') || initialSubmissions,
      announcements: JSON.parse(localStorage.getItem('announcements') || 'null') || initialAnnouncements,
      messages: JSON.parse(localStorage.getItem('messages') || 'null') || initialMessages,
      onboardedUsers: JSON.parse(localStorage.getItem('onboardedUsers') || '[]'),
    };
    
    // Set initial data in both state and localStorage
    setDataState(initialData);
    Object.keys(initialData).forEach(key => {
        const item = localStorage.getItem(key);
        if (!item) {
            localStorage.setItem(key, JSON.stringify(initialData[key as keyof AppData]));
        }
    });

    setIsInitialized(true);
  }, []);

  const setData = (newData: AppData) => {
    setDataState(newData);
    Object.keys(newData).forEach(key => {
      localStorage.setItem(key, JSON.stringify(newData[key as keyof AppData]));
    });
  };

  if (!isInitialized) {
    return <div>Loading application data...</div>; // Or a loading spinner
  }

  return (
    <DataContext.Provider value={{ data, setData }}>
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
