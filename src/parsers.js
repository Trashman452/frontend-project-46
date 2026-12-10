import fs from 'node:fs';
import path from 'node:path';

const readFile = (filepath) => fs.readFileSync(path.resolve(process.cwd(), filepath), 'utf-8');

const parseByExtension = (content, filepath) => {
  const ext = path.extname(filepath).toLowerCase();
  switch (ext) {
    case '.json':
      return JSON.parse(content);
    default:
      throw new Error(`Unsupported file extension: '${ext}'`);
  }
};

const parse = (filepath) => parseByExtension(readFile(filepath), filepath);

export default parse;
