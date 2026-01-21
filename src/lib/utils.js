import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility para combinar clases de Tailwind (estilo Shadcn)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
