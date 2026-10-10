const fs = require('fs');
const transcriptPath = 'C:\\Users\\LENOVO\\.gemini\\antigravity-ide\\brain\\0901acba-23b4-40c8-8a2f-3b63e9586d5e\\.system_generated\\logs\\transcript.jsonl';
if (fs.existsSync(transcriptPath)) {
  const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n');
  const obj = JSON.parse(lines[500]);
  let content = obj.tool_calls[0].args.CodeContent;
  if (typeof content === 'string') {
    if (content.startsWith('"') && content.endsWith('"')) {
      try { content = JSON.parse(content); } catch (e) {}
    }
  }
  fs.writeFileSync('scratch/decoded_step500.html', content, 'utf8');
  console.log('Successfully wrote decoded_step500.html, bytes:', fs.statSync('scratch/decoded_step500.html').size);
}
