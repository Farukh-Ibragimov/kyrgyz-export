type CacheEntry<T> = {
  data: T;
  timestamp: number;
  ttl: number;
  priority: 'high' | 'medium' | 'low';
};

class CacheManager {
  private cache = new Map<string, CacheEntry<any>>();
  private memoryLimit = 50 * 1024 * 1024; 
  private currentMemoryUsage = 0;

  set<T>(key: string, data: T, ttl: number = 5 * 60 * 1000, priority: 'high' | 'medium' | 'low' = 'medium') {
    const size = this.estimateSize(data);
    
    if (this.currentMemoryUsage + size > this.memoryLimit) {
      this.evictLeastImportant();
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
      priority
    });
    
    this.currentMemoryUsage += size;
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    
    if (!entry) return null;
    
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data;
  }

  private estimateSize(obj: any): number {
    return JSON.stringify(obj).length * 2; 
  }

  private evictLeastImportant() {
    const entries = Array.from(this.cache.entries())
      .sort((a, b) => {
        const priorityOrder = { low: 0, medium: 1, high: 2 };
        const priorityDiff = priorityOrder[a[1].priority] - priorityOrder[b[1].priority];
        if (priorityDiff !== 0) return priorityDiff;
        return a[1].timestamp - b[1].timestamp; 
      });

    const toDelete = Math.ceil(entries.length * 0.25);
    for (let i = 0; i < toDelete; i++) {
      this.cache.delete(entries[i][0]);
      this.currentMemoryUsage -= this.estimateSize(entries[i][1].data);
    }
  }

  async prefetch<T>(key: string, fetchFn: () => Promise<T>, ttl?: number): Promise<void> {
    if (!this.get<T>(key)) {
      try {
        const data = await fetchFn();
        this.set(key, data, ttl, 'high');
      } catch (error) {
        console.warn(`Prefetch failed for ${key}:`, error);
      }
    }
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }

  clear() {
    this.cache.clear();
    this.currentMemoryUsage = 0;
  }
}

export const cacheManager = new CacheManager();
