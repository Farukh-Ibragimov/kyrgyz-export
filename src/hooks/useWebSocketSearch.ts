import { useState, useEffect, useRef, useCallback } from 'react';
import type { SearchResult } from '../types/api';

interface UseWebSocketSearchReturn {
  results: SearchResult[];
  totalCount: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  search: (query: string, page?: number, pageSize?: number) => void;
  getItem: (id: number, itemType?: string) => void;
  itemDetail: SearchResult | null;
  disconnect: () => void;
  isConnected: boolean;
}

interface PendingMessage {
  type: 'search' | 'get_item';
  payload: unknown;
}

export const useWebSocketSearch = (): UseWebSocketSearchReturn => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [itemDetail, setItemDetail] = useState<SearchResult | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef<WebSocket | null>(null);
  const reconnectTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingMessages = useRef<PendingMessage[]>([]);

  const sendMessage = useCallback((msg: { search: string } | { id: number; item_type?: string }) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(msg));
      return true;
    }
    return false;
  }, []);

  const flushPendingMessages = useCallback(() => {
    while (pendingMessages.current.length > 0) {
      const msg = pendingMessages.current.shift();
      if (msg) {
        let sent = false;
        if (msg.type === 'search') {
          sent = sendMessage({ ...msg.payload as { search: string } });
        } else {
          sent = sendMessage({ ...msg.payload as { id: number; item_type?: string } });
        }
        if (!sent) {
          pendingMessages.current.unshift(msg);
          break;
        }
      }
    }
  }, [sendMessage]);

  const connect = useCallback(() => {
    try {
      setError(null);
      
      const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/ws/api/v1/search/';
      console.log('Connecting to WebSocket:', wsUrl);
      ws.current = new WebSocket(wsUrl);
      
      ws.current.onopen = () => {
        console.log('WebSocket search connected');
        setIsConnected(true);
        setError(null);
        flushPendingMessages();
      };
      
      ws.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log('WebSocket search response:', data);
          
          // Handle backend errors
          if (data.error) {
            setError(data.error);
            setIsLoading(false);
            return;
          }
          
          if (data.type === 'detail' && data.item) {
            setItemDetail(data.item);
          } else if (data.results) {
            setResults(data.results);
            setTotalCount(data.count || data.results.length);
            setTotalPages(data.total_pages || 1);
          } else if (data.item) {
            setItemDetail(data.item);
          } else {
            setResults([]);
            setTotalCount(0);
            setTotalPages(0);
          }
          
          setIsLoading(false);
        } catch (err) {
          console.error('Error parsing WebSocket message:', err);
          setError('Error parsing search results');
          setIsLoading(false);
        }
      };
      
      ws.current.onerror = (event) => {
        console.error('WebSocket error:', event);
        setError('Connection error');
        setIsConnected(false);
        setIsLoading(false);
      };
      
      ws.current.onclose = () => {
        console.log('WebSocket search disconnected');
        setIsConnected(false);
        
        reconnectTimeout.current = setTimeout(() => {
          connect();
        }, 3000);
      };
    } catch (err) {
      console.error('Error creating WebSocket connection:', err);
      setError('Failed to connect to search service');
      setIsConnected(false);
      setIsLoading(false);
    }
  }, [flushPendingMessages]);

  const search = useCallback((query: string, page: number = 1, pageSize: number = 10) => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    const msg = { search: query.trim() };
    
    const sent = sendMessage(msg);
    if (!sent) {
      pendingMessages.current.push({ type: 'search', payload: { search: query.trim() } });
    }
  }, [sendMessage]);

  const getItem = useCallback((id: number, itemType?: string) => {
    setIsLoading(true);
    const msg = { id, item_type: itemType };
    
    const sent = sendMessage(msg);
    if (!sent) {
      pendingMessages.current.push({ type: 'get_item', payload: { id, item_type: itemType } });
    }
  }, [sendMessage]);

  const disconnect = useCallback(() => {
    if (reconnectTimeout.current) {
      clearTimeout(reconnectTimeout.current);
      reconnectTimeout.current = null;
    }
    
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
    setIsConnected(false);
  }, []);

  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    results,
    totalCount,
    totalPages,
    isLoading,
    error,
    search,
    getItem,
    itemDetail,
    disconnect,
    isConnected
  };
};
