import { spawn, execSync } from 'child_process';
import fs from 'fs';

const fsckOut = execSync('git fsck --lost-found').toString();
const blobIds = fsckOut.split('\n')
  .filter(l => l.includes('dangling blob'))
  .map(l => l.trim().split(/\s+/)[2])
  .filter(Boolean);

console.log(`Searching through ${blobIds.length} blobs in batch...`);

const git = spawn('git', ['cat-file', '--batch']);
let buffer = Buffer.alloc(0);
let currentBlobIndex = 0;

git.stdin.write(blobIds.join('\n') + '\n');
git.stdin.end();

let found = false;
let outputData = '';

git.stdout.on('data', chunk => {
  outputData += chunk.toString('utf8');
  // Check if we hit grainient content
  if (outputData.includes('grainient-canvas') && outputData.includes('webgl') && !outputData.includes('ShapeWaves')) {
    console.log('Found match in batch output!');
    // Extract the file content
    const matchStart = outputData.lastIndexOf('import', outputData.indexOf('grainient-canvas'));
    const matchEnd = outputData.indexOf('export {', outputData.indexOf('grainient-canvas'));
    if (matchStart !== -1 && matchEnd !== -1) {
      const fileContent = outputData.slice(matchStart, outputData.indexOf('\n', matchEnd + 50));
      fs.writeFileSync('scratch/recovered-grainient.tsx', fileContent);
      console.log('Wrote scratch/recovered-grainient.tsx, length:', fileContent.length);
      found = true;
      git.kill();
    }
  }
});

git.on('close', () => {
  console.log('Search finished. Found:', found);
  if (!found) {
    // Check if we found ANY grainient mention
    console.log('Contains grainient:', outputData.includes('grainient'));
  }
});

