import { Controller } from 'react-hook-form';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { TextField, type TextFieldProps } from '@mui/material';

type Iprops<T extends FieldValues> = TextFieldProps & {
  required?: boolean;
  label?: string;
  name?: Path<T>;
  placeholder?: string;
  control?: Control<T>;
  // state-level props
  value?: string;
};

function AppInput<T extends FieldValues>(props: Iprops<T>) {
  const {
    required,
    label,
    name,
    placeholder,
    inputRef,
    control,
    value,
    onChange,
    ...restProps
  } = props;

  return (
    <div className='w-full'>
      {control && name ? (
        <Controller
          name={name}
          control={control}
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <div className='w-full'>
              <TextField
                fullWidth
                error={!!error}
                label={label}
                variant='outlined'
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                {...restProps}
                helperText={error?.message}
              />
            </div>
          )}
        />
      ) : (
        <div className='w-full'>
          <TextField
            fullWidth
            label={label}
            variant='outlined'
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            {...restProps}
          />
        </div>
      )}
    </div>
  );
}

export default AppInput;
