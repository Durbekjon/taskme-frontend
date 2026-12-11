'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown2 } from 'iconsax-react';

export interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  emptyMessage?: string;
  className?: string;
}

/**
 * A checkbox dropdown. A native `<select multiple>` needs ctrl-click to pick a
 * second item, which nobody discovers, so crew used to end up on a single
 * event part even when they worked the whole day.
 */
export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  emptyMessage = 'Nothing to choose from',
  className = '',
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Clicking anywhere else, or pressing Escape, closes the list.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const toggle = (optionValue: string) => {
    onChange(
      value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue],
    );
  };

  const summary = value.length
    ? options
        .filter((o) => value.includes(o.value))
        .map((o) => o.label)
        .join(', ')
    : placeholder;

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:border-black text-left"
      >
        <span
          className={`truncate text-sm ${value.length ? 'text-gray-900' : 'text-gray-500'}`}
          title={value.length ? summary : undefined}
        >
          {summary}
        </span>
        <ArrowDown2 size={14} color="currentColor" className="shrink-0 text-gray-400" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-multiselectable
          className="absolute left-0 right-0 mt-1 min-w-[200px] max-h-60 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-1"
        >
          {options.length === 0 ? (
            <div className="px-3 py-2 text-xs text-gray-500">{emptyMessage}</div>
          ) : (
            options.map((option) => {
              const checked = value.includes(option.value);
              return (
                <label
                  key={option.value}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer text-sm"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(option.value)}
                    className="w-4 h-4 accent-black"
                  />
                  <span className="truncate">{option.label}</span>
                </label>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
