import React, { createContext, useContext, useState, useEffect } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Notification {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning';
  isRead: boolean;
  createdAt: string;
}

interface AppContextType {
  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;

  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Notifications
  notifications: Notification[];
  unreadCount: number;
  markRead: (id: number) => void;
  markAllRead: () => void;
  clearNotifications: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};

// ─── Sample notifications ────────────────────────────────────────────────────

const defaultNotifications: Notification[] = [
  { id: 1, message: 'Task "Design homepage" is due tomorrow', type: 'warning', isRead: false, createdAt: '2026-02-20T03:00:00Z' },
  { id: 2, message: 'Project "Website Redesign" was completed', type: 'success', isRead: false, createdAt: '2026-02-20T02:00:00Z' },
  { id: 3, message: 'You have 3 tasks pending review', type: 'info', isRead: false, createdAt: '2026-02-20T01:00:00Z' },
  { id: 4, message: 'New team member joined the project', type: 'info', isRead: true, createdAt: '2026-02-19T10:00:00Z' },
  { id: 5, message: 'Weekly report is ready', type: 'info', isRead: true, createdAt: '2026-02-19T08:00:00Z' },
];

// ─── Provider ─────────────────────────────────────────────────────────────────

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);
  const toggleDarkMode = () => setDarkMode((prev: boolean) => !prev);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markRead = (id: number) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

  const clearNotifications = () => setNotifications([]);

  return (
    <AppContext.Provider
      value={{
        sidebarOpen, toggleSidebar, closeSidebar,
        darkMode, toggleDarkMode,
        notifications, unreadCount, markRead, markAllRead, clearNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
