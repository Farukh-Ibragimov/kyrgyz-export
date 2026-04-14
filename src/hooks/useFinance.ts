import { useApi } from './useApi';
import { financeService } from '../services/api';
import type { FinanceData } from '../types/api';

export function useFinance() {
  return useApi<FinanceData>({
    queryKey: ['finance'],
    queryFn: financeService.getFinance,
    staleTime: 30 * 60 * 1000, // 30 minutes for finance data
  });
}

export function useFinanceBanner() {
  return useApi<any>({
    queryKey: ['finance-banner'],
    queryFn: financeService.getFinanceBanner,
    staleTime: 30 * 60 * 1000, // 30 minutes for banner
  });
}

export function useFinanceBlock() {
  return useApi<FinanceData>({
    queryKey: ['finance-block'],
    queryFn: financeService.getFinance,
    staleTime: 30 * 60 * 1000, // 30 minutes for finance block
  });
}
