const { execSync, spawn } = require('child_process');
const http = require('http');
const path = require('path');

const BASE = path.resolve(__dirname, '..');
const mode = process.argv[2] || 'web';

const CFG = {
  web: { frontend: 'frontend', frontendPort: 5173 },
  desktop: { frontend: 'inventario_qa_desktop', frontendPort: 5174 },
};

const cfg = CFG[mode];
if (!cfg) {
  console.error('Usage: node run-tests.js [web|desktop]');
  process.exit(1);
}

function waitPort(port, timeout = 90000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      const req = http.get(`http://localhost:${port}`, (res) => {
        res.resume();
        resolve();
      });
      req.on('error', () => {
        if (Date.now() - start > timeout) return reject(new Error(`Timeout waiting for port ${port}`));
        setTimeout(check, 1500);
      });
      req.end();
    };
    check();
  });
}

function killPrevious() {
  try {
    const out = execSync('netstat -ano | findstr ":3000" | findstr LISTENING', { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
    const pids = [...new Set(out.split('\n').map(l => l.trim().split(/\s+/).pop()).filter(Boolean))];
    pids.forEach(pid => {
      try { execSync(`taskkill /f /pid ${pid}`, { stdio: 'ignore' }); } catch (_) {}
    });
  } catch (_) {}

  try {
    const out = execSync(`netstat -ano | findstr ":${cfg.frontendPort}" | findstr LISTENING`, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
    const pids = [...new Set(out.split('\n').map(l => l.trim().split(/\s+/).pop()).filter(Boolean))];
    pids.forEach(pid => {
      try { execSync(`taskkill /f /pid ${pid}`, { stdio: 'ignore' }); } catch (_) {}
    });
  } catch (_) {}
}

const childPids = [];

function cleanup() {
  childPids.forEach(pid => {
    try { execSync(`taskkill /f /pid ${pid} /t`, { stdio: 'ignore' }); } catch (_) {}
  });
}

async function main() {
  killPrevious();

  console.log(`\n[QA] Starting backend + ${cfg.frontend}...`);

  const backend = spawn('pnpm', ['dev'], {
    cwd: path.join(BASE, 'backend'),
    shell: true,
    stdio: 'ignore',
    detached: true,
  });

  const frontend = spawn('pnpm', ['dev'], {
    cwd: path.join(BASE, cfg.frontend),
    shell: true,
    stdio: 'ignore',
    detached: true,
  });

  childPids.push(backend.pid, frontend.pid);
  backend.unref();
  frontend.unref();

  process.on('SIGINT', () => { cleanup(); process.exit(0); });
  process.on('SIGTERM', () => { cleanup(); process.exit(0); });

  try {
    console.log('[QA] Waiting for backend (port 3000)...');
    await waitPort(3000);
    console.log('[QA] Backend ready!');

    console.log(`[QA] Waiting for frontend (port ${cfg.frontendPort})...`);
    await waitPort(cfg.frontendPort);
    console.log('[QA] Frontend ready!\n');

    console.log('[QA] Running tests...\n');
    execSync('pnpm test', {
      cwd: path.join(BASE, 'tests', mode),
      stdio: 'inherit',
      env: { ...process.env },
    });
    console.log('\n[QA] All tests passed!\n');
  } catch (err) {
    if (err.status !== undefined) {
      console.error(`\n[QA] Tests failed (exit code ${err.status})\n`);
    } else {
      console.error(`\n[QA] Error: ${err.message}\n`);
    }
  } finally {
    cleanup();
    process.exit(0);
  }
}

main();
