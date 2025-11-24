import { Controller } from 'react-hook-form';
import { useCreateBlog } from './use-create-blog';
import { FileUpload } from '../../../shared/upload/FileUpload';
import QuillEditor from '../../../shared/components/Input/QuillEditor';
import AppInput from '../../../shared/components/Input/AppInput';
import { Button } from '@mui/material';

const CreateBlog = () => {
  const { formHooks, formSubmit, navigate, isLoading } = useCreateBlog();
  const { control, watch, reset } = formHooks;
  console.log(watch('description'));
  return (
    <form onSubmit={formSubmit} className='space-y-4 max-w-5xl mx-auto'>
      <AppInput name='title' label={'Title'} control={control} />
      <AppInput name='category' label={'Category'} control={control} />
      <Controller
        name='coverImage'
        control={control}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <div className='w-full'>
            <FileUpload image={value} setImage={onChange} />
            <p className='text-red-500 text-xs'>{error?.message}</p>
          </div>
        )}
      />
      <Controller
        name='description'
        control={control}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <div className='w-full'>
            <QuillEditor value={value} onChange={onChange} className />
            <p className='text-red-500 text-xs'>{error?.message}</p>
          </div>
        )}
      />
      <div className='flex justify-end gap-4'>
        <Button
          type='reset'
          onClick={() => {
            reset();
            navigate(-1);
          }}
        >
          Cancel
        </Button>
        <Button variant='contained' type='submit' loading={isLoading}>
          Publish
        </Button>
      </div>
    </form>
  );
};

export default CreateBlog;
