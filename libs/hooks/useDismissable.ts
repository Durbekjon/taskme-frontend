'use client';

import { useEffect, type RefObject } from 'react';

/**
 * Closes a popover, dropdown or modal when the user clicks outside it or
 * presses Escape.
 *
 * Panels used to be closable only by hitting the exact button that opened
 * them, which is not how anyone expects a dropdown to behave.
 */
export function useDismissable(
  open: boolean,
  onDismiss: () => void,
  ref?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      // No ref means the whole surface is the backdrop (a full-screen modal
      // handles its own click target), so only the key handler applies.
      if (!ref) return;
      if (!ref.current?.contains(event.target as Node)) onDismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss();
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onDismiss, ref]);
}
