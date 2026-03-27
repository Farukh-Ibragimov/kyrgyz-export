import { useApi } from './useApi';
import { mainService } from '../services/api';
import type { MainData } from '../types/api';

export function useMain() {
  return useApi<MainData[]>({
    queryKey: ['main'],
    queryFn: mainService.getMain,
  });
}
