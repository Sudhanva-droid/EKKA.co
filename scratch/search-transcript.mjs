import fs from 'fs';
import readline from 'readline';

const p = 'C:/Users/aakar/.gemini/antigravity/brain/f8d4aaf5-7406-4ea4-a622-0192d05b94f9/.system_generated/logs/transcript_full.jsonl';
const fileStream = fs.createReadStream(p);
const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

let foundCount = 0;
for await (const line of rl) {
  if (line.includes('grainient.tsx') && (line.includes('read_file') || line.includes('edit_file') || line.includes('write_file'))) {
    try {
      const obj = JSON.parse(line);
      // Check tool calls or tool output
      const str = JSON.stringify(obj);
      if (str.includes('softness') || str.includes('grainAmount') || str.includes('simplex') || str.includes('WebGL2RenderingContext')) {
        console.log('Found step index:', obj.step_index, 'type:', obj.type);
        fs.writeFileSync(`scratch/step-${obj.step_index}.json`, str);
        foundCount++;
      }
    } catch (e) {}
  }
}
console.log('Total found:', foundCount);

