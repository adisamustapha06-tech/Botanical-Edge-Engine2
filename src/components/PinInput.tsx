import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PinInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  hint?: string;
  showLabel: string;
  hideLabel: string;
  autoComplete?: string;
  disabled?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

export function PinInput({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  showLabel,
  hideLabel,
  autoComplete = 'off',
  disabled = false,
  inputRef,
}: PinInputProps) {
  const [visible, setVisible] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 4);
    onChange(digitsOnly);
  };

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#17201A]">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          id={id}
          type={visible ? 'text' : 'password'}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={4}
          autoComplete={autoComplete}
          disabled={disabled}
          value={value}
          onChange={handleChange}
          placeholder="••••"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`w-full min-h-[50px] rounded-xl border bg-white pl-4 pr-24 text-lg font-semibold tracking-[0.45em] tabular-nums text-[#17201A] placeholder:text-[#8C9890] placeholder:tracking-[0.35em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] disabled:bg-[#ECEFE9] disabled:text-[#6B786F] ${
            error ? 'border-[#991B1B] bg-[#FEF2F2]/40' : 'border-[#C9D2C5] hover:border-[#9CA898]'
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          disabled={disabled}
          aria-label={visible ? hideLabel : showLabel}
          className="absolute right-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] disabled:opacity-50"
        >
          {visible ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          <span>{visible ? hideLabel : showLabel}</span>
        </button>
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-[#4C5950]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-[#991B1B]">
          {error}
        </p>
      )}
    </div>
  );
}
