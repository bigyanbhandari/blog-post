import { Skeleton, Stack } from '@mui/material';

export const BlogCardSkeleton = () => {
  return (
    <div className='w-full'>
      <Skeleton variant='rounded' height={200} />

      <Stack spacing={0.5}>
        <Skeleton variant='text' width={100} height={20} />

        <Skeleton variant='text' width='80%' height={30} />

        <Skeleton variant='text' width='100%' height={15} />
        <Skeleton variant='text' width='95%' height={15} />
        <Skeleton variant='text' width='90%' height={15} />
      </Stack>
    </div>
  );
};
