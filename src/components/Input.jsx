// Input.js
import React from 'react';

const Input = ({
  label,
  placeholder,
  onChange,
  value,
  type = 'text',
  className,
  errors,
  touched,
  ...inputProps
}) => {
  return (
    <div className='mb-4'>
      <input
        type={type}
        className={` text-base font-normal placeholder:text-gray-100 appearance-none border border-gray-200 rounded-md w-full p-[0.8rem] focus-visible:ring-[#b3b5be] focus:border-[#b3b5be] ${className}`}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
        {...inputProps}
      />
      {
        errors && touched ?
          (
            <div className="inline-flex p-2.5 bg-light-red rounded-md w-full mt-2 text-sm text-red">{errors}</div>
          ) : null
      }
    </div>
  );
};

export default Input;
