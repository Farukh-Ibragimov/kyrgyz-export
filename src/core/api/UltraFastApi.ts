import { cacheManager } from '../cache/CacheManager';

class UltraFastApi {
  private baseUrl = '/api/v1/';
  private prefetchQueue = new Set<string>();
  private isPrefetching = false;

  async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const cacheKey = `GET:${endpoint}:${JSON.stringify(options || {})}`;
    
    const cached = cacheManager.get<T>(cacheKey);
    if (cached) {
      return cached;
    }

    const response = await fetch(this.baseUrl + endpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    cacheManager.set(cacheKey, data, 10 * 60 * 1000, 'high');
    
    return data;
  }

  async getMultiple<T>(requests: Array<{ endpoint: string; options?: RequestInit }>): Promise<T[]> {
    const promises = requests.map(req => this.get<T>(req.endpoint, req.options));
    return Promise.all(promises);
  }

  async prefetchCritical(paths: string[]) {
    if (this.isPrefetching) return;
    
    this.isPrefetching = true;
    
    try {
      await Promise.all(
        paths.map(async (path) => {
          if (!cacheManager.has(`GET:${path}`)) {
            await cacheManager.prefetch(`GET:${path}`, () => this.get(path), 15 * 60 * 1000);
          }
        })
      );
    } finally {
      this.isPrefetching = false;
    }
  }

  schedulePrefetch(endpoint: string) {
    if (this.prefetchQueue.has(endpoint)) return;
    
    this.prefetchQueue.add(endpoint);
    
    setTimeout(() => {
      if (this.prefetchQueue.has(endpoint)) {
        cacheManager.prefetch(`GET:${endpoint}`, () => this.get(endpoint), 10 * 60 * 1000);
        this.prefetchQueue.delete(endpoint);
      }
    }, 100);
  }

  clearCache() {
    cacheManager.clear();
  }

  getCacheStats() {
    return {
      size: cacheManager['cache'].size,
      memoryUsage: cacheManager['currentMemoryUsage'],
    };
  }
}

export const ultraFastApi = new UltraFastApi();
