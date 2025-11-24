import { useRef } from 'react';
import { Button } from '@mui/material';
import toast from 'react-hot-toast';

interface Props {
  image: string;
  setImage: (image: string) => void;
}

export const FileUpload = ({ image, setImage }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSizeMB = 5;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
    } else if (file.size > maxSizeMB * 1024 * 1024) {
      toast.error(`File size should be <= ${maxSizeMB}MB`);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setImage(base64); // Store Base64, works with GET
      };
      reader.readAsDataURL(file);
    }

    e.target.value = '';
  };

  const handleIconClick = () => {
    if (image) {
      setImage('');
    } else {
      inputRef.current?.click();
    }
  };

  return (
    <div>
      <input
        type='file'
        ref={inputRef}
        accept='.png,.svg,.jpg,.jpeg,.webp'
        onChange={handleImageChange}
        className='hidden'
      />
      <Button onClick={handleIconClick} variant='contained'>
        {image ? 'Remove' : 'Upload'}
      </Button>

      {image && (
        <img
          src={image}
          height={200}
          width={200}
          className='rounded-md mt-4 object-cover'
        />
      )}
    </div>
  );
};
