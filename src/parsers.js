import { load as parseYaml } from 'js-yaml';

const parsers = {
  json: JSON.parse,
  yml: parseYaml,
  yaml: parseYaml,
};

const parse = (data, format) => {
  const parser = parsers[format];
  if (!parser) {
    throw new Error(`Unsupported file extension: '${format}'`);
  }
  return parser(data);
};

export default parse;
