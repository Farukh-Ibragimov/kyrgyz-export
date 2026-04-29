import React, { Suspense, lazy, ComponentType } from 'react';

interface LazyComponentProps {
  loader: () => Promise<{ default: ComponentType<any> }>;
  fallback?: React.ReactNode;
  delay?: number;
}

export function LazyComponent({ 
  loader, 
  fallback = <div className="loading-spinner">Loading...</div>,
  delay = 200 
}: LazyComponentProps) {
  const LazyComponent = lazy(loader);

  return (
    <Suspense fallback={fallback}>
      <LazyComponent />
    </Suspense>
  );
}

export function withLazyLoading<P extends object>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  fallback?: React.ReactNode,
  delay?: number
) {
  return function LazyWrapper(props: P) {
    return (
      <LazyComponent 
        loader={importFunc} 
        fallback={fallback}
        delay={delay}
      />
    );
  };
}
