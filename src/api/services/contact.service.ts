import { apiClient } from '../index';

export const contactService = {
  submitForm: async (data: { name: string; phone: string; email: string; description: string }) => {
    const response = await apiClient.client.post('/main/contact-form/', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },
};
