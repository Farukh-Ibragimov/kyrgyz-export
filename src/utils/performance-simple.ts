// Simplified performance utilities - removed heavy monitoring
import React from 'react';

export interface PerformanceMetrics {
  fcp: number;
  lcp: number;
  fid: number;
  cls: number;
  ttfb: number;
}

export class PerformanceMonitor {
  private metrics: Partial<PerformanceMetrics> = {};

  constructor() {
    // Lightweight initialization
  }

  public getMetrics(): Partial<PerformanceMetrics> {
    return { ...this.metrics };
  }

  public logMetrics() {
    // Simplified logging - no console spam
  }

  public disconnect() {
    // No observers to disconnect
  }
}

export class ApiPerformanceTracker {
  private static requests: Map<string, number> = new Map();

  static startRequest(url: string) {
    // Disabled for performance
  }

  static endRequest(url: string): number | null {
    // Disabled for performance
    return null;
  }

  static getAverageRequestTime(): number {
    return 0;
  }
}

export const measureRenderTime = (componentName: string) => {
  return <P extends object>(WrappedComponent: React.ComponentType<P>) => {
    return React.memo((props: P) => {
      return React.createElement(WrappedComponent, props);
    });
  };
};
