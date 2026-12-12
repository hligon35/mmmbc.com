import { spawn, spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const port = '8787';
const wrangler = resolve(import.meta.dirname, '../node_modules/wrangler/bin/wrangler.js');
const worker = spawn(process.execPath, [
  wrangler, 'dev', '--local', '--ip', '127.0.0.1', '--port', port
], { stdio: ['ignore', 'pipe', 'pipe'] });

let workerOutput = '';
worker.stdout.on('data', (chunk) => { workerOutput += chunk; });
worker.stderr.on('data', (chunk) => { workerOutput += chunk; });

async function waitUntilReady() {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    if (worker.exitCode !== null) throw new Error(workerOutput || 'Local Worker exited before becoming ready.');
    try {
      const response = await fetch(`http://127.0.0.1:${port}/api/public/announcements`);
      if (response.status > 0) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  throw new Error(`Local Worker did not become ready.\n${workerOutput}`);
}

try {
  await waitUntilReady();
  const verify = spawn(process.execPath, ['./scripts/verify_integrations.mjs'], {
    stdio: 'inherit',
    env: { ...process.env, BASE_URL: `http://127.0.0.1:${port}` }
  });
  const exitCode = await new Promise((resolve) => verify.on('exit', resolve));
  process.exitCode = Number(exitCode || 0);
} finally {
  // Wrangler starts its CLI and local runtime as child processes.
  if (process.platform === 'win32' && worker.exitCode === null && worker.pid) {
    const result = spawnSync('taskkill.exe', ['/pid', String(worker.pid), '/t', '/f'], { windowsHide: true });
    if (result.status !== 0) throw result.error || new Error(String(result.stderr));
  } else {
    worker.kill('SIGTERM');
  }
}
