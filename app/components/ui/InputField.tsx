"use client";

import React from "react";

interface InputUserProps {
  name: string;
  label: string;
  type?: string;
  value: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
  rightElement?:React.ReactNode;
  inputRightElement?: React.ReactNode;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function InputUser({
  name,
  label,
  type = "text",
  value,
  required = false,
  placeholder,
  error,
  onChange,
  rightElement,
  inputRightElement,
}: InputUserProps) {
  return (
    <div className=" relative w-full ">
      <div className="flex items-center justify-between">
       <label
        htmlFor={name}
        className="block text-[12px] font-large text-gray-900  "
      >
        {label}
        {required && <span className="text-[#078f86] ml-1">*</span>}
      </label>
       {rightElement}

</div >
<div className="relative w-full text-[#8b9abo] hover:text-[#od9488]">
      <input
        name={name}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-1 focus:ring-teal-700"
      />
      {inputRightElement &&
      (
        <div className="absolute right-4 top-1/2 inset-y-o right-o flex items-center pr-4">{inputRightElement}
          </div>

      )
      }
     </div>
      

      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
       </div>
  );
}