import { apiClient } from '../index';

export const contactService = {
  submitForm: async (data: { name: string; phone: string; email: string; description: string }) => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('phone', data.phone);
    formData.append('email', data.email);
    formData.append('description', data.description);
    
    const response = await apiClient.client.post('/main/contact-form/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
