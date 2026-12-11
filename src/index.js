import { readFileSync } from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildDiff from './diff.js';
import formatDiff from './formatters/index.js';

const genDiff = (filepath1, filepath2, format = 'stylish') => {
  const data1 = readFileSync(filepath1, 'utf-8');
  const data2 = readFileSync(filepath2, 'utf-8');

  const format1 = path.extname(filepath1).slice(1);
  const format2 = path.extname(filepath2).slice(1);

  const data1Parsed = parse(data1, format1);
  const data2Parsed = parse(data2, format2);

  const diff = buildDiff(data1Parsed, data2Parsed);
  return formatDiff(diff, format);
};

export default genDiff;
