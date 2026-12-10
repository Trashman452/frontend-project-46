import _ from 'lodash';
import parse from './parsers.js';

const buildLine = (key, sign, value) => `  ${sign} ${key}: ${value}`;

const genDiff = (filepath1, filepath2) => {
  const data1 = parse(filepath1);
  const data2 = parse(filepath2);

  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)));

  const lines = keys.flatMap((key) => {
    if (!_.has(data2, key)) return buildLine(key, '-', data1[key]);
    if (!_.has(data1, key)) return buildLine(key, '+', data2[key]);
    if (data1[key] !== data2[key]) {
      return [
        buildLine(key, '-', data1[key]),
        buildLine(key, '+', data2[key]),
      ];
    }
    return buildLine(key, ' ', data1[key]);
  });

  return `{\n${lines.join('\n')}\n}`;
};

export default genDiff;
