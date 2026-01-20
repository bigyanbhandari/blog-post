import { Controller } from 'react-hook-form';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { MenuItem, TextField, type TextFieldProps } from '@mui/material';

type Option = {
  label: string;
  value: string | number;
};

type IProps<T extends FieldValues> = Omit<TextFieldProps, 'name'> & {
  required?: boolean;
  label?: string;
  name: Path<T>;
  control: Control<T>;
  options: Option[];
};

function AppSelect<T extends FieldValues>(props: IProps<T>) {
  const { name, control, label, required, options, ...restProps } = props;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          select
          fullWidth
          label={label}
          required={required}
          error={!!error}
          helperText={error?.message}
          {...restProps}
        >
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      )}
    />
  );
}

export default AppSelect;
