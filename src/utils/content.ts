import { readFileSync } from 'node:fs';
import path from 'node:path';

const CONTENT_DIR = 'docs';

export const readContentFile = (fileName: string): string =>
  readFileSync(path.join(process.cwd(), CONTENT_DIR, fileName), 'utf8');
