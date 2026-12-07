import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { imageDimensions } from '@/data/imageDimensions';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const imageUrl = (name: string) => `/images/${name}.webp`;

export const imageSrcSet = (name: string) =>
  `/images/${name}-400.webp 400w, /images/${name}-800.webp 800w, /images/${name}.webp 1800w`;

export const imageSize = (name: string) => imageDimensions[name] ?? { w: 1800, h: 1200 };

export const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value);

export const arabicDigits = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
