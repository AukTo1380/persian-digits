/** English or Arabic-Indic digits to Persian/Dari digits. */
export function toFa(value: string | number): string;
/** Persian/Dari or Arabic-Indic digits to English digits. */
export function toEn(value: string | number): string;
/** English or Persian/Dari digits to Arabic-Indic digits. */
export function toAr(value: string | number): string;
/** Add thousand separators to an integer or decimal string. */
export function addSeparators(value: string | number, sep?: string): string;
