import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import genDiff from '../src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getPath = (filename) => path.join(__dirname, '..', 'fixtures', filename);

const readFixture = (filename) => readFileSync(getPath(filename), 'utf-8').replace(/\r\n/g, '\n').trim();

const cases = [
  ['file1.json', 'file2.json'],
];

test.each(cases)('gendiff(%s, %s)', (file1, file2) => {
  const expected = readFixture('expectedStylish.txt');
  expect(genDiff(getPath(file1), getPath(file2))).toBe(expected);
});
