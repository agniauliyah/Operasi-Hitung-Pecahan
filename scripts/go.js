const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const root = path.resolve(__dirname, '..');
const frontend = path.join(root, 'fracsmart');
const backend = path.join(root, 'server');
const required = [
  path.join(frontend, 'node_modules', 'vite'),
  path.join(backend, 'node_modules', 'express'),
];
if (required.some((item) => !fs.existsSync(item))) {
  console.error('Dependensi belum terpasang. Jalankan: npm install di folder utama, lalu npm install di folder fracsmart dan server.');
  process.exit(1);
}
const children = [
  spawn(process.execPath, [path.join(backend, 'index.js')], { cwd: backend, stdio: 'inherit' }),
  spawn(process.execPath, [path.join(frontend, 'node_modules', 'vite', 'bin', 'vite.js'), '--host', '0.0.0.0'], { cwd: frontend, stdio: 'inherit' }),
];
function stop() { for (const child of children) child.kill(); }
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
children.forEach((child) => child.on('exit', (code) => { if (code && code !== 0) { stop(); process.exitCode = code; } }));
