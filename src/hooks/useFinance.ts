import { useApi } from './useApi';
import { financeService } from '../services/api';
import type { FinanceData } from '../types/api';

export function useFinance() {
  return useApi<FinanceData>({
    queryKey: ['finance'],
    queryFn: financeService.getFinance,
  });
}

export function useFinanceBanner() {
  return useApi<any>({
    queryKey: ['finance-banner'],
    queryFn: financeService.getFinanceBanner,
  });
}

export function useFinanceBlock() {
  return useApi<FinanceData>({
    queryKey: ['finance-block'],
    queryFn: financeService.getFinance,
  });
}
