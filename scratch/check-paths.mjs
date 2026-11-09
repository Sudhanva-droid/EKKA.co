import fs from 'fs';
import path from 'path';

function checkFile(file) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(/\/brand\/[a-zA-Z0-9_\-\.\/]+/g);
  if (matches) {
    matches.forEach(clean => {
      const full = path.join('public', clean);
      if (!fs.existsSync(full)) {
        console.log('BROKEN PATH:', clean, 'in', file);
      }
    });
  }
}

function walk(dir) {
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const full = path.join(dir, item);
    if (item === 'node_modules' || item === '.git' || item === '.output') continue;
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (full.endsWith('.tsx') || full.endsWith('.ts') || full.endsWith('.jsx') || full.endsWith('.html')) {
      checkFile(full);
    }
  }
}

walk('src');
console.log('Checked all files in src');

