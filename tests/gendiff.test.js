import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import genDiff from '../src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const getPath = (filename) => path.join(__dirname, '..', 'fixtures', filename);
const readFixture = (filename) => readFileSync(getPath(filename), 'utf-8').replace(/\r\n/g, '\n').trimEnd();

const cases = [
  ['file1.json', 'file2.json', 'stylish', 'expectedStylish.txt'],
  ['file1.yml', 'file2.yml', 'stylish', 'expectedStylish.txt'],
  ['file1.yaml', 'file2.yaml', 'stylish', 'expectedStylish.txt'],
  ['file1.json', 'file2.json', 'plain', 'expectedPlain.txt'],
  ['file1.yml', 'file2.yml', 'plain', 'expectedPlain.txt'],
  ['file1.yaml', 'file2.yaml', 'plain', 'expectedPlain.txt'],
  ['file1.json', 'file2.json', 'json', 'expectedJson.txt'],
  ['file1.yml', 'file2.yml', 'json', 'expectedJson.txt'],
  ['file1.yaml', 'file2.yaml', 'json', 'expectedJson.txt'],
];

test.each(cases)('stylish: gendiff(%s, %s)', (file1, file2) => {
  expect(genDiff(getPath(file1), getPath(file2))).toBe(readFixture('expectedStylish.txt'));
});

test.each(cases)('plain: gendiff(%s, %s)', (file1, file2) => {
  expect(genDiff(getPath(file1), getPath(file2), 'plain')).toBe(readFixture('expectedPlain.txt'));
});
