import { twMerge } from 'tailwind-merge';

type ClassValue = string | number | null | false | undefined | ClassValue[];

/** Joins conditional class names and resolves conflicting Tailwind utilities. */
export function cn(...values: ClassValue[]): string {
  const flat: string[] = [];

  const walk = (value: ClassValue) => {
    if (!value && value !== 0) return;
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    flat.push(String(value));
  };

  values.forEach(walk);
  return twMerge(flat.join(' '));
}