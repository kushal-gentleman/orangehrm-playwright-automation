import fs from 'fs';
import path from 'path';

/**
 * Reads JSON test data from src/testdata folder
 * @param fileName example: 'users.json'
 */
export function readTestData<T = any>(fileName: string): T {
  const filePath = path.resolve(
    process.cwd(),
    'src',
    'testdata',
    fileName
  );

  if (!fs.existsSync(filePath)) {
    throw new Error(`Test data file not found: ${fileName}`);
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(fileContent) as T;
}
