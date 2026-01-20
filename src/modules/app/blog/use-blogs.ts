import { useNavigate } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';
import client from '../../../shared/lib/axios/axios';
import { type BlogList, type PaginatedResponse } from './type';
import { APP_ROUTES } from '../../../shared/constants/path';
import { useBlogMutation } from '../create-blog/use-blog-mutation';
import { useState, type ChangeEvent } from 'react';

export const useBlogs = () => {
  const navigate = useNavigate();
  const [searchTitle, setSearchTitle] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState<number>(1);
  const PAGE_SIZE = 9;
  const { isDeleting, deleteBlog } = useBlogMutation();
  const { data, isLoading } = useQuery({
    queryKey: ['blog', query, category, page],
    queryFn: async () => {
      const response = await client.get<PaginatedResponse<BlogList>>('blogs', {
        params: {
          title: searchTitle,
          category,
          _page: page,
          _per_page: PAGE_SIZE,
        },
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
    setPage(1);
    setQuery(searchTitle);
  };

  function handleCategory(cat: string) {
    setPage(1);
    setCategory(cat === 'all' ? null : cat);
  }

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
    handleCategory,
    category,
    page,
    setPage,
    PAGE_SIZE,
  };
};
