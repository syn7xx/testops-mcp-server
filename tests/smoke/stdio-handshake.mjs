import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Smoke test for the published artifact.
 *
 * Unit tests drive the server through an in-memory transport, so a broken build
 * (bad alias resolution, a missing dist entry, a transport that does not start)
 * would still pass them. This spawns the built binary the way a client does and
 * checks the two calls every MCP client makes first.
 *
 * Run after `npm run build`, from the repository root.
 */

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);
const entry = path.join(root, 'dist/index.js');

const child = spawn(process.execPath, [entry], {
  cwd: root,
  stdio: ['pipe', 'pipe', 'pipe'],
  env: {
    ...process.env,
    // Nothing is called that would reach the network, but the client needs a base URL.
    TESTOPS_URL: 'http://127.0.0.1:1',
    TESTOPS_TOKEN: 'smoke-test-token',
  },
});

let stdout = '';
let stderr = '';
child.stdout.on('data', (chunk) => {
  stdout += chunk;
});
child.stderr.on('data', (chunk) => {
  stderr += chunk;
});

function send(message) {
  child.stdin.write(`${JSON.stringify(message)}\n`);
}

function fail(reason) {
  console.error(`Smoke test failed: ${reason}`);
  console.error(`--- stdout ---\n${stdout}`);
  console.error(`--- stderr ---\n${stderr}`);
  child.kill();
  process.exit(1);
}

const timeout = setTimeout(() => fail('no response within 15s'), 15_000);

child.on('error', (error) => fail(error.message));
child.on('exit', (code) => {
  if (code !== 0) fail(`server exited with code ${code}`);
});

send({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'smoke', version: '0.0.0' },
  },
});

setTimeout(() => {
  send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  send({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} });
}, 500);

child.stdout.on('data', () => {
  const responses = stdout
    .split('\n')
    .filter(Boolean)
    .flatMap((line) => {
      try {
        return [JSON.parse(line)];
      } catch {
        return [];
      }
    });

  const init = responses.find((message) => message.id === 1);
  const list = responses.find((message) => message.id === 2);
  if (!init || !list) return;

  clearTimeout(timeout);

  if (init.error)
    fail(`initialize returned an error: ${JSON.stringify(init.error)}`);
  const name = init.result?.serverInfo?.name;
  if (name !== 'testops-mcp-server') fail(`unexpected server name: ${name}`);

  if (list.error)
    fail(`tools/list returned an error: ${JSON.stringify(list.error)}`);
  const tools = list.result?.tools ?? [];
  if (tools.length === 0) fail('no tools were registered');
  for (const required of [
    'ping',
    'project_list',
    'testcase_get',
    'testplan_list',
  ]) {
    if (!tools.some((tool) => tool.name === required))
      fail(`missing tool: ${required}`);
  }

  console.log(`Smoke test passed: ${name}, ${tools.length} tools`);
  child.kill();
  process.exit(0);
});
