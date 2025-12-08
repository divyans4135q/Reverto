import { useQuery } from '@tanstack/react-query';
import client from '../api/client';

export const useStats = () => {
  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      const response = await client.get('/admin/overview/');
      return response.data;
    },
  });
};

export const useReturns = () => {
  return useQuery({
    queryKey: ['returns'],
    queryFn: async () => {
        const response = await client.get('/returns/');
        return response.data;
    },
  });
};

export const useRiders = () => {
  return useQuery({
    queryKey: ['riders'],
    queryFn: async () => {
        const response = await client.get('/riders/');
        return response.data; 
    }
  });
};

export const useSellers = () => {
    return useQuery({
      queryKey: ['sellers'],
      queryFn: async () => {
          const response = await client.get('/sellers/');
          return response.data;
      }
    });
};

export const useHubs = () => {
    return useQuery({
      queryKey: ['hubs'],
      queryFn: async () => {
          const response = await client.get('/hubs/');
          return response.data;
      }
    });
};

export const useSupportTickets = () => {
    return useQuery({
      queryKey: ['tickets'],
      queryFn: async () => {
          const response = await client.get('/support/tickets/');
          return response.data;
      }
    });
};

export const useNotifications = () => {
    return useQuery({
      queryKey: ['notifications'],
      queryFn: async () => {
          const response = await client.get('/notifications/');
          return response.data;
      }
    });
};
