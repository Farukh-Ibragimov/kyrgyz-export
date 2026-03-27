import { apiClient } from '../../api/index';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

export const useDownloadMutation = () => {
  return useMutation({
    mutationKey: ['download'],
    mutationFn: async (downloadId: string) => {
      try {
        const response = await apiClient.client.get<Blob>(`download/${downloadId}`, {
          responseType: 'blob',
        });
        return response.data;
      } catch (error) {
        if (axios.isAxiosError(error)) {
          throw new Error(error.response?.data?.message || 'Ошибка загрузки файла');
        }
        throw error;
      }
    },
  });
};
