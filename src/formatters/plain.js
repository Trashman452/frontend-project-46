import _ from 'lodash';

const stringify = (value) => {
  if (_.isPlainObject(value)) return '[complex value]';
  if (_.isString(value)) return `'${value}'`;
  return String(value);
};

const iter = (nodes, parentPath) => nodes.flatMap((node) => {
  const property = parentPath ? `${parentPath}.${node.key}` : node.key;

  switch (node.type) {
    case 'nested':
      return iter(node.children, property);
    case 'added':
      return [`Property '${property}' was added with value: ${stringify(node.value)}`];
    case 'removed':
      return [`Property '${property}' was removed`];
    case 'changed':
      return [`Property '${property}' was updated. From ${stringify(node.value1)} to ${stringify(node.value2)}`];
    default:
      return [];
  }
});

const plain = (diff) => iter(diff, '').join('\n');

export default plain;
