import { execSync } from 'child_process';
import fs from 'fs';

const out = execSync('git fsck --lost-found').toString();
const blobs = out.split('\n')
  .filter(l => l.includes('dangling blob'))
  .map(l => l.trim().split(/\s+/)[2])
  .filter(Boolean);

console.log('Total dangling blobs:', blobs.length);
for (const b of blobs) {
  try {
    const content = execSync(`git cat-file -p ${b}`, { maxBuffer: 10 * 1024 * 1024 }).toString();
    if (content.includes('grainient-canvas') && (content.includes('WebGL') || content.includes('webgl2') || content.includes('noise') || content.includes('grain'))) {
      if (!content.includes('ShapeWaves') && !content.includes('vgpu')) {
        console.log('FOUND GRAINIENT BLOB:', b);
        fs.writeFileSync('scratch/original-grainient.tsx', content);
        break;
      }
    }
  } catch (e) {}
}
