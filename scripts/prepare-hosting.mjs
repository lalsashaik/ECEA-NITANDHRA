import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webDir, '..');

const distDir = path.join(webDir, 'dist');
const legacyPublicDir = path.join(repoRoot, 'public');
const stagingDir = path.join(repoRoot, 'hosting_staging');

if (!fs.existsSync(distDir)) {
  console.error('Error: web/dist does not exist. Run "npm run build" first.');
  process.exit(1);
}

fs.rmSync(stagingDir, { recursive: true, force: true });
fs.mkdirSync(stagingDir, { recursive: true });

// 1. Copy compiled React public website (index.html + assets/*)
fs.cpSync(distDir, stagingDir, { recursive: true });

// 2. Copy untouched administrative portal (public/portal/**)
fs.cpSync(path.join(legacyPublicDir, 'portal'), path.join(stagingDir, 'portal'), {
  recursive: true,
});

// 3. Copy shared assets (public/assets/**)
fs.cpSync(path.join(legacyPublicDir, 'assets'), path.join(stagingDir, 'assets'), {
  recursive: true,
});

// 4. Preserve public/styles/request.css required by portal/event-management.html
const stylesDir = path.join(stagingDir, 'styles');
fs.mkdirSync(stylesDir, { recursive: true });
fs.copyFileSync(
  path.join(legacyPublicDir, 'styles', 'request.css'),
  path.join(stylesDir, 'request.css'),
);

console.log('Prepared combined Firebase Hosting staging folder at:', stagingDir);
console.log('Included: React public build + untouched portal/ + shared assets/ + styles/request.css');
