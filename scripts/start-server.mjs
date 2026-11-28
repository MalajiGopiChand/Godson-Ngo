import { fileURLToPath } from 'node:url';

if (process.env.DEPLOY_TARGET === 'node') {
  const cli = new URL('../node_modules/next/dist/bin/next', import.meta.url);
  process.argv = [process.execPath, fileURLToPath(cli), 'start', '--hostname', '0.0.0.0'];
  await import(cli.href);
} else {
  await import('./sites-env.mjs');
  const cli = new URL('../node_modules/wrangler/bin/wrangler.js', import.meta.url);
  process.argv = [process.execPath, fileURLToPath(cli), 'dev', '--config', 'dist/server/wrangler.json', '--local', '--persist-to', '.wrangler/state', '--ip', '127.0.0.1', '--inspector-port', '0'];
  await import(cli.href);
}
