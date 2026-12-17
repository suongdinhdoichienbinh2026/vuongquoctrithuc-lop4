import React, { useEffect, useRef, useState } from 'react';

export interface FreeNumberInputProps {
  value: number;
  onChangeValue: (next: number) => void;
  min?: number;
  max?: number;
  /** When true, displays empty string instead of "0" for optional fields (e.g. Số bài SGK, Thời lượng). */
  emptyWhenZero?: boolean;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
}

/**
 * Controlled integer input that allows clearing and typing digits freely without
 * snapping back to 0 on every keystroke or forcing repeated spinner clicks.
 */
export const FreeNumberInput: React.FC<FreeNumberInputProps> = ({
  value,
  onChangeValue,
  min = 0,
  max = 999999,
  emptyWhenZero = false,
  placeholder,
  className = '',
  ariaLabel,
}) => {
  const formatDisplay = (n: number) => (emptyWhenZero && n === 0 ? '' : String(n));
  const [rawText, setRawText] = useState<string>(() => formatDisplay(value));
  const isFocusedRef = useRef(false);

  useEffect(() => {
    if (!isFocusedRef.current) {
      setRawText(formatDisplay(value));
    }
  }, [value, emptyWhenZero]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (digits === '') {
      setRawText('');
      onChangeValue(min);
      return;
    }

    const normalized = digits.replace(/^0+(?=\d)/, '');
    const parsed = Number.parseInt(normalized, 10);
    if (Number.isNaN(parsed)) {
      setRawText('');
      onChangeValue(min);
      return;
    }

    if (parsed > max) {
      setRawText(String(max));
      onChangeValue(max);
      return;
    }

    setRawText(normalized);
    onChangeValue(Math.max(min, parsed));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    isFocusedRef.current = true;
    if (e.currentTarget.value !== '') {
      e.currentTarget.select();
    }
  };

  const handleBlur = () => {
    isFocusedRef.current = false;
    const parsed = rawText === '' ? min : Number.parseInt(rawText, 10);
    const finalVal = Number.isNaN(parsed) ? min : Math.min(max, Math.max(min, parsed));
    if (finalVal !== value) {
      onChangeValue(finalVal);
    }
    setRawText(formatDisplay(finalVal));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(max, value + 1);
      setRawText(formatDisplay(next));
      onChangeValue(next);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(min, value - 1);
      setRawText(formatDisplay(next));
      onChangeValue(next);
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete="off"
      value={rawText}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      aria-label={ariaLabel}
      className={className}
    />
  );
};
