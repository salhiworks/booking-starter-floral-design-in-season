/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text (butter), the DARK surface that carries it (stem green),
 * and the two text colours a filled accent button may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#f4e7b0',
  dark: '#2c4720',
  onAccent: ['#1c2b14', '#ffffff'],
} as const;
