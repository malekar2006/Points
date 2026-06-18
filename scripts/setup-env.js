const fs = require('fs');
const path = require('path');

function ensureFile(source, target) {
  if (fs.existsSync(target)) {
    return;
  }

  fs.copyFileSync(source, target);
  console.log(`Created ${path.relative(process.cwd(), target)} from ${path.relative(process.cwd(), source)}`);
}

const root = process.cwd();
const backendEnvExample = path.join(root, 'backend', '.env.example');
const backendEnv = path.join(root, 'backend', '.env');

if (fs.existsSync(backendEnvExample)) {
  ensureFile(backendEnvExample, backendEnv);
}
