import test from 'node:test';
import assert from 'node:assert/strict';
import { toFa, toEn, toAr, addSeparators } from './index.js';

test('toFa converts English and Arabic-Indic digits', () => {
  assert.equal(toFa('1405/09/28'), '۱۴۰۵/۰۹/۲۸');
  assert.equal(toFa('٠١٢٣٤٥٦٧٨٩'), '۰۱۲۳۴۵۶۷۸۹');
  assert.equal(toFa(0), '۰');
});
test('toEn converts Persian and Arabic-Indic digits', () => {
  assert.equal(toEn('۱۲۳۴۵۶۷۸۹۰'), '1234567890');
  assert.equal(toEn('٤٥٦'), '456');
  assert.equal(toEn('abc ۱'), 'abc 1');
});
test('toAr converts English and Persian digits', () => {
  assert.equal(toAr('1405/09/28'), '١٤٠٥/٠٩/٢٨');
  assert.equal(toAr('۱۲۳'), '١٢٣');
  assert.equal(toAr('Price 1۲۳٤'), 'Price ١٢٣٤');
});
test('addSeparators', () => {
  assert.equal(addSeparators('1234567'), '1,234,567');
  assert.equal(addSeparators('-1234.5678'), '-1,234.5678');
  assert.equal(addSeparators('۱۲۳۴۵'), '12,345');
  assert.equal(addSeparators('999'), '999');
  assert.equal(addSeparators('abc'), 'abc');
});
test('addSeparators treats the separator as plain text', () => {
  assert.equal(addSeparators('1234567', '$&'), '1$&234$&567');
  assert.equal(addSeparators('1234567', '٬'), '1٬234٬567');
});
