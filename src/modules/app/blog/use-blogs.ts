import { useNavigate } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';
import client from '../../../shared/lib/axios/axios';
import type { BlogList } from './type';
import { APP_ROUTES } from '../../../shared/constants/path';
import { useBlogMutation } from '../create-blog/use-blog-mutation';
import { useState, type ChangeEvent } from 'react';

export const useBlogs = () => {
  const navigate = useNavigate();
  const [searchTitle, setSearchTitle] = useState('');
  const [query, setQuery] = useState('');
  console.log(searchTitle);
  const { isDeleting, deleteBlog } = useBlogMutation();
  const { data, isLoading } = useQuery({
    queryKey: ['blog', query],
    queryFn: async () => {
      const response = await client.get<BlogList[]>('blogs', {
        params: { title: searchTitle },
      });
      return response?.data;
    },
  });

  function onEdit(id: string) {
    navigate(`/${APP_ROUTES.EDIT_BLOG}/${id}`);
  }

  function onDelete(id: string) {
    deleteBlog(id);
  }
  function onLearnMore(id: string) {
    navigate(`/${APP_ROUTES.BLOG_DETAIL}/${id}`);
  }

  function onChange(e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) {
    if (!e.target.value) {
      setQuery('');
    }
    setSearchTitle(e.target.value);
  }

  const handleSearch = () => {
    setQuery(searchTitle);
  };
  return {
    data,
    isLoading,
    navigate,
    onEdit,
    onDelete,
    isDeleting,
    onLearnMore,
    onChange,
    searchTitle,
    handleSearch,
  };
};
