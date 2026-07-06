import { InputHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={clsx(
        'w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900',
        'placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

export default Input
