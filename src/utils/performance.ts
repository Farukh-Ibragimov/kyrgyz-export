import React from 'react';

// Performance monitoring utilities

export interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

export class PerformanceMonitor {
  private metrics: Partial<PerformanceMetrics> = {};
  private observers: PerformanceObserver[] = [];

  constructor() {
    this.initializeObservers();
  }

  private initializeObservers() {
    // First Contentful Paint
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.name === 'first-contentful-paint') {
            this.metrics.fcp = entry.startTime;
          }
        });
      });
      observer.observe({ entryTypes: ['paint'] });
      this.observers.push(observer);
    }

    // Largest Contentful Paint
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.entryType === 'largest-contentful-paint') {
            this.metrics.lcp = entry.startTime;
          }
        });
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(observer);
    }

    // First Input Delay
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.entryType === 'first-input') {
            this.metrics.fid = (entry as any).processingStart - entry.startTime;
          }
        });
      });
      observer.observe({ entryTypes: ['first-input'] });
      this.observers.push(observer);
    }

    // Cumulative Layout Shift
    if ('PerformanceObserver' in window) {
      let clsValue = 0;
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        });
        this.metrics.cls = clsValue;
      });
      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(observer);
    }

    // Time to First Byte
    if ('performance' in window && 'getEntriesByType' in performance) {
      const navigationEntries = performance.getEntriesByType('navigation');
      if (navigationEntries.length > 0) {
        this.metrics.ttfb = (navigationEntries[0] as any).responseStart - (navigationEntries[0] as any).requestStart;
      }
    }
  }

  public getMetrics(): Partial<PerformanceMetrics> {
    return { ...this.metrics };
  }

  public logMetrics() {
    console.log('Performance Metrics:', this.metrics);
    
    // Log warnings for poor performance
    if (this.metrics.fcp && this.metrics.fcp > 1800) {
      console.warn(`Poor FCP: ${this.metrics.fcp}ms (should be < 1800ms)`);
    }
    if (this.metrics.lcp && this.metrics.lcp > 2500) {
      console.warn(`Poor LCP: ${this.metrics.lcp}ms (should be < 2500ms)`);
    }
    if (this.metrics.fid && this.metrics.fid > 100) {
      console.warn(`Poor FID: ${this.metrics.fid}ms (should be < 100ms)`);
    }
    if (this.metrics.cls && this.metrics.cls > 0.1) {
      console.warn(`Poor CLS: ${this.metrics.cls} (should be < 0.1)`);
    }
    if (this.metrics.ttfb && this.metrics.ttfb > 800) {
      console.warn(`Poor TTFB: ${this.metrics.ttfb}ms (should be < 800ms)`);
    }
  }

  public disconnect() {
    this.observers.forEach(observer => observer.disconnect());
  }
}

// API request performance tracking
export class ApiPerformanceTracker {
  private static requests: Map<string, number> = new Map();

  static startRequest(url: string) {
    this.requests.set(url, performance.now());
  }

  static endRequest(url: string): number | null {
    const startTime = this.requests.get(url);
    if (startTime) {
      const duration = performance.now() - startTime;
      this.requests.delete(url);
      
      if (duration > 3000) {
        console.warn(`Slow API request: ${url} took ${duration.toFixed(2)}ms`);
      }
      
      return duration;
    }
    return null;
  }

  static getAverageRequestTime(): number {
    const times = Array.from(this.requests.values());
    return times.length > 0 ? times.reduce((a, b) => a + b, 0) / times.length : 0;
  }
}

// Component render performance tracking
export const measureRenderTime = (componentName: string) => {
  return <P extends object>(WrappedComponent: React.ComponentType<P>) => {
    return React.memo((props: P) => {
      const startTime = React.useRef<number>(0);
      
      React.useLayoutEffect(() => {
        startTime.current = performance.now();
      });
      
      React.useEffect(() => {
        if (startTime.current) {
          const renderTime = performance.now() - startTime.current;
          if (renderTime > 16) { // More than one frame
            console.warn(`Slow render: ${componentName} took ${renderTime.toFixed(2)}ms`);
          }
        }
      });
      
      return React.createElement(WrappedComponent, props);
    });
  };
};
