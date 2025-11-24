import { useBlogDetail } from './use-blog-detail';

export const BlogDetail = () => {
  const { data } = useBlogDetail();
  return (
    <div className='space-y-4 py-10'>
      <p>{data?.category}</p>
      <h1 className='text-4xl font-semibold'>{data?.title}</h1>
      <img
        src={data?.coverImage}
        className='h-[400px] w-full object-cover rounded-md'
      />
      <p dangerouslySetInnerHTML={{ __html: data?.description || '' }}></p>
    </div>
  );
};

export default BlogDetail;
