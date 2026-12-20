/** 0-based list position as a two-digit label: 0 -> "01". */
export const pad2 = (i: number) => String(i + 1).padStart(2, '0');
