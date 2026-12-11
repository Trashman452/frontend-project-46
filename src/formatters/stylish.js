import _ from 'lodash';

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) return String(value);

  const currentIndent = ' '.repeat((depth + 1) * 4);
  const bracketIndent = ' '.repeat(depth * 4);

  const lines = Object.entries(value)
    .map(([key, val]) => `${currentIndent}${key}: ${stringify(val, depth + 1)}`);

  return ['{', ...lines, `${bracketIndent}}`].join('\n');
};

const iter = (nodes, depth) => nodes.flatMap((node) => {
  const signIndent = ' '.repeat(depth * 4 - 2);
  const plainIndent = ' '.repeat(depth * 4);
  const signed = (sign, value) => `${signIndent}${sign} ${node.key}: ${stringify(value, depth)}`;

  switch (node.type) {
    case 'nested':
      return [
        `${plainIndent}${node.key}: {`,
        ...iter(node.children, depth + 1),
        `${plainIndent}}`,
      ];
    case 'added':
      return [signed('+', node.value)];
    case 'removed':
      return [signed('-', node.value)];
    case 'changed':
      return [signed('-', node.value1), signed('+', node.value2)];
    default:
      return [`${plainIndent}${node.key}: ${stringify(node.value, depth)}`];
  }
});

const stylish = (diff) => ['{', ...iter(diff, 1), '}'].join('\n');

export default stylish;
