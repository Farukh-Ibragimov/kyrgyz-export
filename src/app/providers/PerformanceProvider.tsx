import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { PerformanceMonitor, ApiPerformanceTracker } from '../../utils/performance';

interface PerformanceContextType {
  monitor: PerformanceMonitor | null;
  metrics: any;
  logMetrics: () => void;
}

const PerformanceContext = createContext<PerformanceContextType | null>(null);

interface PerformanceProviderProps {
  children: ReactNode;
}

export function PerformanceProvider({ children }: PerformanceProviderProps) {
  const [monitor] = React.useState(() => new PerformanceMonitor());
  const [metrics, setMetrics] = React.useState({});

  useEffect(() => {
    // Update metrics every 5 seconds
    const interval = setInterval(() => {
      const currentMetrics = monitor.getMetrics();
      setMetrics(currentMetrics);
    }, 5000);

    return () => {
      clearInterval(interval);
      monitor.disconnect();
    };
  }, [monitor]);

  const logMetrics = () => {
    monitor.logMetrics();
  };

  // Log metrics on page load
  useEffect(() => {
    setTimeout(() => {
      logMetrics();
    }, 3000); // Wait 3 seconds for initial metrics
  }, []);

  return (
    <PerformanceContext.Provider value={{ monitor, metrics, logMetrics }}>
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
