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
    <div className=''>
      <input
        type={type}
        className={`mb-4 text-base font-normal placeholder:text-gray-100 appearance-none border border-gray-200 rounded-md w-full p-[0.8rem] focus-visible:ring-[#b3b5be] focus:border-[#b3b5be] ${className}`}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
        {...inputProps}
      />
      {
        errors && touched ?
          (
            <span className="inline-flex text-sm text-red">{errors}</span>
          ) : null
      }
    </div>
  );
};

export default Input;
