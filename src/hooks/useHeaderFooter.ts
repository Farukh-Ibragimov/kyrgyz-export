import { useApi } from './useApi';
import { mainService } from '../services/api';
import { HeaderFooter } from '../types/api';

export function useHeaderFooter() {
  return useApi<HeaderFooter[]>({
    queryKey: ['header-footer'],
    queryFn: mainService.getHeaderFooter,
  });
}
