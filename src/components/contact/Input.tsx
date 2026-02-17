'use client'

import React from 'react'

const inputStyles =
  'w-full p-4 rounded-xl md:rounded-2xl border-2 border-transparent outline-none bg-white transition-colors'

type InputProps = {
  id: string
  label: string
  type?: string
  placeholder?: string
  error?: string
  required?: boolean
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'>

const Input = ({
  id,
  label,
  type = 'text',
  placeholder,
  error,
  required,
  value,
  onChange,
  ...rest
}: InputProps) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-base font-semibold text-title pb-2.5"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={inputStyles}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && (
        <span id={`${id}-error`} className="text-sm text-red-500 mt-1 block">
          {error}
        </span>
      )}
    </div>
  )
}

export default Input
