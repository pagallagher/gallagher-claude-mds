import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const agentFilePath = path.resolve(__dirname, '../agents/agent.md');
const agentMd = fs.readFileSync(agentFilePath, 'utf8');

export const agentPath = agentFilePath;
export const agent = agentMd;
export function getAgent() {
  return agentMd;
}
