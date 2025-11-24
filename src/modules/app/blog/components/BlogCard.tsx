import type { BlogList } from '../type';
import { IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface Props {
  data: BlogList;
  onEdit: (id: string) => void;
  onDelete?: (id: string) => void;
  isDeleting: boolean;
  onLearnMore: (id: string) => void;
}

export const BlogCard = ({
  data,
  onEdit,
  onDelete,
  isDeleting,
  onLearnMore,
}: Props) => {
  return (
    <div className='relative space-y-3 group  rounded-md p-3 '>
      <div className='absolute top-4 right-8 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity'>
        <IconButton
          size='small'
          color='default'
          className='bg-white!'
          onClick={() => onEdit(data.id)}
        >
          <EditIcon fontSize='small' />
        </IconButton>
        <IconButton
          size='small'
          color='error'
          className='bg-white!'
          loading={isDeleting}
          onClick={() => onDelete?.(data.id)}
        >
          <DeleteIcon fontSize='small' />
        </IconButton>
      </div>

      {/* Image */}
      <img
        src={data?.coverImage}
        height={200}
        width={300}
        className='rounded-md w-full object-cover h-[200px] md:w-[300px]'
      />

      {/* Text */}
      <div className='space-y-1'>
        <p className='text-gray-700'>{data?.category}</p>
        <h1 className='text-xl font-medium'>{data?.title}</h1>
        <p
          className='line-clamp-3 text-justify h-17'
          dangerouslySetInnerHTML={{ __html: data?.description }}
        />
        <p
          className='text-blue-700 underline flex justify-end w-full cursor-pointer'
          onClick={() => onLearnMore(data?.id)}
        >
          Learn More
        </p>
      </div>
    </div>
  );
};
