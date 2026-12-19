const FA = '۰۱۲۳۴۵۶۷۸۹';
const AR = '٠١٢٣٤٥٦٧٨٩';

/** English or Arabic-Indic digits -> Persian/Dari digits. */
export function toFa(value) {
  return String(value)
    .replace(/[0-9]/g, (d) => FA[d])
    .replace(/[٠-٩]/g, (d) => FA[AR.indexOf(d)]);
}

/** Persian/Dari or Arabic-Indic digits -> English digits. */
export function toEn(value) {
  return String(value)
    .replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(AR.indexOf(d)));
}

/** English or Persian/Dari digits -> Arabic-Indic digits. */
export function toAr(value) {
  return String(value)
    .replace(/[0-9]/g, (d) => AR[d])
    .replace(/[۰-۹]/g, (d) => AR[FA.indexOf(d)]);
}

/** Add thousand separators to an integer or decimal string. Any digit style is accepted; the result uses English digits. Other input is returned unchanged. */
export function addSeparators(value, sep = ',') {
  const s = toEn(value).trim();
  const m = /^(-?)(\d+)(\.\d+)?$/.exec(s);
  if (!m) return String(value);
  const [, sign, int, frac = ''] = m;
  return sign + int.replace(/\B(?=(\d{3})+(?!\d))/g, () => sep) + frac;
}
