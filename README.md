# dari-digits

Small, zero-dependency helpers for Persian/Dari numbers. Works in Node 18+ and modern browsers (ES modules).

<div dir="rtl">

## فارسی / دری
تبدیل ارقام انگلیسی، فارسی و عربی به هم، و اضافه کردن جداکنندهٔ هزارگان. بدون هیچ وابستگی دیگر.

</div>

## Install
```bash
npm install github:AukTo1380/persian-digits
```

## Use
```js
import { toFa, toEn, toAr, addSeparators } from 'dari-digits'; // package name is dari-digits

toFa('1405/09/28');        // '۱۴۰۵/۰۹/۲۸'
toEn('۱۲۳۴');              // '1234'
toAr('1405');              // '١٤٠٥'
addSeparators('1234567');  // '1,234,567'
```

| Function | What it does |
|---|---|
| `toFa(value)` | English / Arabic-Indic digits to Persian digits |
| `toEn(value)` | Persian / Arabic-Indic digits to English digits |
| `toAr(value)` | English / Persian digits to Arabic-Indic digits |
| `addSeparators(value, sep = ',')` | Thousand separators for integer or decimal strings |

## Test
```bash
npm test
```

## Contributing

Help is welcome, also in Dari or Persian. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License
MIT
