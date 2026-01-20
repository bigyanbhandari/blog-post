import { Button, Chip, IconButton, Pagination, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';

import { BlogCard } from './components/BlogCard';
import { BlogCardSkeleton } from './components/BlogCardSkeleton';
import { APP_ROUTES } from '../../../shared/constants/path';
import { BLOG_CATEGORIES } from '../../../shared/constants/constant';
import { useBlogs } from './use-blogs';

export default function Blog() {
  const {
    data,
    page,
    setPage,
    PAGE_SIZE,
    isLoading,
    navigate,
    onEdit,
    onDelete,
    isDeleting,
    onLearnMore,
    onChange,
    searchTitle,
    handleSearch,
    category,
    handleCategory,
  } = useBlogs();

  const filterCategories = [{ label: 'All', value: 'all' }, ...BLOG_CATEGORIES];

  const pageCount = data ? Math.ceil(data.items / PAGE_SIZE) : 0;

  return (
    <div className='py-15'>
      <div className='bg-blue-50 pt-4 pb-8 flex flex-col gap-4 justify-center items-center'>
        <p className='text-lg text-blue-950 font-medium'>BLOG</p>
        <p className='text-4xl font-semibold max-w-md text-center'>
          Maximizing Efficiency with Insider Tips and Strategies
        </p>
        <p className='text-lg max-w-lg text-center'>
          Explore our blog to uncover insider tips, strategies, and expert
          insights that can drive your business communication forward.
        </p>
      </div>

      <div className='bg-gray-100 p-4 flex gap-4 items-center flex-col md:flex-row'>
        <div className='flex gap-2 items-center w-full overflow-x-auto custom-scroll'>
          {filterCategories.map((item) => {
            const selectedCategory = item.value === category;
            return (
              <Chip
                key={item.value}
                label={item.label}
                className={`${
                  selectedCategory
                    ? 'bg-[#1976D2]! text-white!'
                    : 'bg-white! text-gray-700!'
                }`}
                onClick={() => handleCategory(item.value)}
              />
            );
          })}
        </div>

        <div className='flex gap-2 items-center shrink-0'>
          <TextField
            value={searchTitle}
            onChange={onChange}
            placeholder='Search by title'
            variant='outlined'
            size='small'
          />
          <IconButton onClick={handleSearch} color='primary'>
            <SearchIcon />
          </IconButton>
        </div>
      </div>

      <div className='flex justify-end mt-4'>
        <Button
          variant='contained'
          onClick={() => navigate(`/${APP_ROUTES.CREATE_BLOG}`)}
          startIcon={<AddIcon />}
        >
          Publish
        </Button>
      </div>

      <div className='mt-4'>
        <p className='text-2xl font-medium'>Latest Blogs</p>
        <p>Here are some latest articles you might find interesting.</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6'>
        {isLoading ? (
          [...Array(PAGE_SIZE)].map((_, index) => (
            <div key={index} className='w-full'>
              <BlogCardSkeleton />
            </div>
          ))
        ) : data?.data?.length ? (
          data.data.map((blog) => (
            <div key={blog.id} className='w-full'>
              <BlogCard
                data={blog}
                onEdit={onEdit}
                onDelete={onDelete}
                isDeleting={isDeleting}
                onLearnMore={onLearnMore}
              />
            </div>
          ))
        ) : (
          <div className='flex justify-center items-center text-3xl col-span-full'>
            No Data...
          </div>
        )}
      </div>

      {pageCount > 1 && (
        <div className='flex justify-center mt-8'>
          <Pagination
            page={page}
            count={pageCount}
            onChange={(_, value) => setPage(value)}
            color='primary'
          />
        </div>
      )}
    </div>
  );
}
