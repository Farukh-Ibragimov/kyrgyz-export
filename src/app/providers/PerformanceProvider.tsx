import React, { createContext, useContext, ReactNode } from 'react';
import { PerformanceMonitor, ApiPerformanceTracker } from '../../utils/performance-simple';

interface PerformanceContextType {
  monitor: null;
  metrics: {};
  logMetrics: () => void;
}

const PerformanceContext = createContext<PerformanceContextType | null>(null);

interface PerformanceProviderProps {
  children: ReactNode;
}

export function PerformanceProvider({ children }: PerformanceProviderProps) {
  return (
    <PerformanceContext.Provider value={{ monitor: null, metrics: {}, logMetrics: () => {} }}>
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformance() {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error('usePerformance must be used within PerformanceProvider');
  }
  return context;
}
