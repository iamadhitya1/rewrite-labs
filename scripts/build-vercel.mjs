import { cpSync, rmSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root    = resolve(__dirname, '..');
const deploy  = resolve(root, '..', 'rewrite-labs-deploy');

// Clean deploy folder
if (existsSync(deploy)) {
  rmSync(deploy, { recursive: true, force: true });
}
mkdirSync(deploy, { recursive: true });

// Copy built frontend
cpSync(resolve(root, 'dist'), resolve(deploy, 'dist'), { recursive: true });

// Copy Vercel config
cpSync(resolve(root, 'vercel.json'), resolve(deploy, 'vercel.json'));

// Copy API serverless functions
if (existsSync(resolve(root, 'api'))) {
  cpSync(resolve(root, 'api'), resolve(deploy, 'api'), { recursive: true });
}

// Copy .vercel/project.json so Vercel knows which project to deploy to
mkdirSync(resolve(deploy, '.vercel'), { recursive: true });
cpSync(resolve(root, '.vercel', 'project.json'), resolve(deploy, '.vercel', 'project.json'));

console.log('✓ Deploy folder ready at ../rewrite-labs-deploy');
console.log('  Next: cd ..\\rewrite-labs-deploy && vercel --prod');
