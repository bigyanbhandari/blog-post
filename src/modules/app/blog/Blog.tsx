import { Button, InputAdornment, TextField } from '@mui/material';
import { BlogCard } from './components/BlogCard';
import { APP_ROUTES } from '../../../shared/constants/path';
import AddIcon from '@mui/icons-material/Add';
import { useBlogs } from './use-blogs';
import { BlogCardSkeleton } from './components/BlogCardSkeleton';
import SearchIcon from '@mui/icons-material/Search';

export default function Blog() {
  const {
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
  } = useBlogs();

  return (
    <div className='py-15'>
      <div className='flex justify-between gap-10'>
        <div className='flex gap-2 items-center'>
          <TextField
            value={searchTitle}
            onChange={onChange}
            placeholder='Search by title'
            variant='outlined'
            size='small'
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <SearchIcon color='action' />
                </InputAdornment>
              ),
            }}
          />
          <Button variant='contained' onClick={handleSearch}>
            Search
          </Button>
        </div>
        <div className='flex justify-end'>
          <Button
            variant='contained'
            onClick={() => navigate(`/${APP_ROUTES.CREATE_BLOG}`)}
            startIcon={<AddIcon />}
          >
            Publish
          </Button>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6'>
        {isLoading ? (
          [...Array(8)].map((_, index) => (
            <div key={index} className='w-full'>
              <BlogCardSkeleton />
            </div>
          ))
        ) : data?.length ? (
          data?.map((blog) => (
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
          <div className='flex justify-center items-center text-3xl'>
            No Data...
          </div>
        )}
      </div>
    </div>
  );
}
