import { useApi } from './useApi';
import { mainService } from '../services/api';

export function useHeaderFooter() {
  return useApi<any[]>({
    queryKey: ['header-footer'],
    queryFn: mainService.getHeaderFooter,
  });
}
