// Demo mode context and utilities
import { createContext, useContext, ReactNode, useState } from 'react';

interface DemoModeContextType {
  isDemoMode: boolean;
  setDemoMode: (enabled: boolean) => void;
  demoUser: any | null;
  setDemoUser: (user: any) => void;
}

const DemoModeContext = createContext<DemoModeContextType | undefined>(undefined);

export function DemoModeProvider({ children }: { children: ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoUser, setDemoUser] = useState(null);

  const setDemoMode = (enabled: boolean) => {
    setIsDemoMode(enabled);
    if (!enabled) {
      setDemoUser(null);
    }
  };

  return (
    <DemoModeContext.Provider value={{ 
      isDemoMode, 
      setDemoMode, 
      demoUser, 
      setDemoUser 
    }}>
      {children}
    </DemoModeContext.Provider>
  );
}

export function useDemoMode() {
  const context = useContext(DemoModeContext);
  if (context === undefined) {
    throw new Error('useDemoMode must be used within a DemoModeProvider');
  }
  return context;
}

// Check if we're in demo mode
export function isDemoModeActive(): boolean {
  return localStorage.getItem('demo-mode') === 'true';
}

// Set demo mode
export function setDemoModeActive(active: boolean): void {
  if (active) {
    localStorage.setItem('demo-mode', 'true');
  } else {
    localStorage.removeItem('demo-mode');
  }
}

// Get demo user
export function getDemoUser(): any | null {
  const userData = localStorage.getItem('demo-user');
  return userData ? JSON.parse(userData) : null;
}

// Set demo user
export function setDemoUser(user: any): void {
  localStorage.setItem('demo-user', JSON.stringify(user));
}