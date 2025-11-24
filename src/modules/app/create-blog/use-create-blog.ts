import { useForm } from 'react-hook-form';
import type { BlogSchemaType } from './blog-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { blogSchema } from './blog-schema';
import { useBlogMutation } from './use-blog-mutation';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import client from '../../../shared/lib/axios/axios';
import type { BlogList } from '../blog/type';

export const useCreateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const formHooks = useForm<BlogSchemaType>({
    resolver: zodResolver(blogSchema),
    mode: 'onChange',
  });

  const { publishBlog, isLoading, updateBlog } = useBlogMutation();
  const { data: editData } = useQuery({
    queryKey: ['blog', id],
    queryFn: async () => {
      const response = await client.get<BlogList>(`blogs/${id}`);
      return response?.data;
    },
  });
  const { handleSubmit, reset } = formHooks;

  function onSubmitHandler(data: BlogSchemaType) {
    if (id) {
      updateBlog({ id, data }).then((res) => {
        if (res) {
          onSucccess();
        }
      });
    } else {
      publishBlog(data).then((res) => {
        if (res) {
          onSucccess();
        }
      });
    }
  }

  function onSucccess() {
    reset();
    navigate(-1);
  }

  useEffect(() => {
    reset({
      title: editData?.title,
      category: editData?.category,
      coverImage: editData?.coverImage,
      description: editData?.description,
    });
  }, [id, editData]);

  return {
    formHooks,
    formSubmit: handleSubmit(onSubmitHandler),
    navigate,
    isLoading,
  };
};
