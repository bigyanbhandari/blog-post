import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import client from '../../../../shared/lib/axios/axios';
import type { BlogList } from '../type';

export const useBlogDetail = () => {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ['blog', id],
    queryFn: async () => {
      const response = await client.get<BlogList>(`blogs/${id}`);
      return response?.data;
    },
  });
  return {
    data,
  };
};
