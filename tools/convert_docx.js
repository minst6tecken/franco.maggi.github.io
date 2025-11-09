const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

async function convert(inputPath, outputPath) {
  const absIn = path.resolve(inputPath);
  const absOut = path.resolve(outputPath);
  if (!fs.existsSync(absIn)) {
    console.error('Input file not found:', absIn);
    process.exit(2);
  }

  try {
    const result = await mammoth.convertToHtml({path: absIn});
    const htmlBody = result.value; // HTML
    const messages = result.messages;

    const outHtml = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>System Description</title>\n<style>body{font-family:system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; padding:24px; max-width:900px; margin:0 auto; background:#fff;} h1,h2,h3{color:#111} pre{background:#f7f7f7;padding:8px;border-radius:6px}</style>\n</head>\n<body>\n${htmlBody}\n\n<!-- conversion messages -->\n${messages.length ? '<pre>Conversion messages:\n' + messages.map(m=>m.message).join('\n') + '</pre>' : ''}\n</body>\n</html>`;

    fs.writeFileSync(absOut, outHtml, 'utf8');
    console.log('Wrote', absOut);
  } catch (err) {
    console.error('Conversion failed:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: node convert_docx.js input.docx output.html');
    process.exit(2);
  }
  convert(args[0], args[1]);
}
