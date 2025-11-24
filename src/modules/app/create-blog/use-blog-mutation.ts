import { useMutation, useQueryClient } from '@tanstack/react-query';
import client from '../../../shared/lib/axios/axios';
import type { BlogSchemaType } from './blog-type';
import toast from 'react-hot-toast';

async function publishBlog(data: BlogSchemaType) {
  const res = await client.post('blogs', data);
  return res;
}

async function updateBlog({ id, data }: { id: string; data: BlogSchemaType }) {
  const res = await client.put(`blogs/${id}`, data);
  return res;
}
async function deleteBlog(id: string) {
  const res = await client.delete(`blogs/${id}`);
  return res;
}

export const useBlogMutation = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: publishBlog,
    onSuccess: (res) => {
      if (res?.data) {
        toast.success('Blog published successfully.');
        queryClient.invalidateQueries({
          queryKey: ['blog'],
        });
      }
    },
    onError: (err) => {
      toast.error(err?.message);
    },
  });
  const { mutateAsync: updateAsync, isPending: isUpdating } = useMutation({
    mutationFn: updateBlog,
    onSuccess: (res) => {
      if (res?.data) {
        toast.success('Blog updated successfully.');
        queryClient.invalidateQueries({
          queryKey: ['blog'],
        });
      }
    },
    onError: (err) => {
      toast.error(err?.message);
    },
  });
  const { mutateAsync: deleteAsync, isPending: isDeleting } = useMutation({
    mutationFn: deleteBlog,
    onSuccess: (res) => {
      if (res?.data) {
        toast.success('Blog deleted successfully.');
        queryClient.invalidateQueries({
          queryKey: ['blog'],
        });
      }
    },
    onError: (err) => {
      toast.error(err?.message);
    },
  });

  return {
    publishBlog: mutateAsync,
    isLoading: isPending || isUpdating,
    updateBlog: updateAsync,
    deleteBlog: deleteAsync,
    isDeleting,
  };
};
