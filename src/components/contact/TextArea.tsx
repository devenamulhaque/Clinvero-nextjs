'use client'

import React from 'react'

const textAreaStyles =
  'w-full p-4 rounded-xl md:rounded-2xl border-2 border-transparent bg-white outline-none resize-none transition-colors'

type TextAreaProps = {
  id: string
  label: string
  placeholder?: string
  rows?: number
  error?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
} & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>

function TextArea({
  id,
  label,
  placeholder,
  rows = 4,
  error,
  value,
  onChange,
  ...rest
}: TextAreaProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-base font-semibold text-title pb-2.5"
      >
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={textAreaStyles}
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

export default TextArea
