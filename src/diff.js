import _ from 'lodash';

const buildDiff = (data1, data2) => {
  const keys = _.union(Object.keys(data1), Object.keys(data2)).sort();

  return keys.map((key) => {
    const has1 = _.has(data1, key);
    const has2 = _.has(data2, key);
    const value1 = data1[key];
    const value2 = data2[key];

    if (!has1) return { key, type: 'added', value: value2 };
    if (!has2) return { key, type: 'removed', value: value1 };

    if (_.isPlainObject(value1) && _.isPlainObject(value2)) {
      return { key, type: 'nested', children: buildDiff(value1, value2) };
    }

    if (!_.isEqual(value1, value2)) {
      return {
        key, type: 'changed', value1, value2,
      };
    }

    return { key, type: 'unchanged', value: value1 };
  });
};

export default buildDiff;
