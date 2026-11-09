import fs from 'fs';
import path from 'path';

const base = 'C:/Users/aakar/.gemini/antigravity/brain';
const dirs = fs.readdirSync(base);

let found = false;
for (const d of dirs) {
  const p = path.join(base, d, '.system_generated/logs/transcript_full.jsonl');
  if (fs.existsSync(p)) {
    console.log('Checking:', d);
    const content = fs.readFileSync(p, 'utf8');
    const idx = content.indexOf('uRamp[8]');
    if (idx !== -1) {
      console.log('Found uRamp[8] in conversation:', d);
      // Find the tool call that wrote or read the full file
      const lines = content.split('\n');
      for (const line of lines) {
        if (line.includes('uRamp[8]') && (line.includes('write_file') || line.includes('read_file'))) {
          try {
            const obj = JSON.parse(line);
            if (obj.tool_calls) {
              for (const tc of obj.tool_calls) {
                if (tc.args?.Content && tc.args.Content.includes('uRamp[8]')) {
                  fs.writeFileSync('scratch/full-original-grainient.tsx', tc.args.Content);
                  console.log('EXTRACTED FULL ORIGINAL GRAINIENT! Length:', tc.args.Content.length);
                  found = true;
                  break;
                }
              }
            }
            if (!found && obj.content && obj.content.includes('uRamp[8]')) {
              // Might be read_file output
              if (obj.content.length > 5000) {
                fs.writeFileSync('scratch/full-original-read.txt', obj.content);
                console.log('Saved read_file output, length:', obj.content.length);
              }
            }
          } catch (e) {}
        }
        if (found) break;
      }
    }
  }
  if (found) break;
}

