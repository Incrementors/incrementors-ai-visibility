// FAQ builder: one content file -> FAQPage JSON-LD + Markdown (+ Word .docx when available).
//
// Usage (run from a working folder, not inside the plugin folder):
//   node <path-to>/build_faq.js faq-content.json [output-folder]
//
// Always writes:   faq-schema.json  (FAQPage JSON-LD; schema answers = visible answer minus the CTA)
//                  faq-answers.md   (Markdown copy of the visible FAQs)
// Also writes:     faq-answers.docx when the `docx` package (version 9) is installed, either next
//                  to this script or in the folder you run the command from:
//                  npm install docx@9
// If `docx` is not installed or cannot be installed, the .docx step is skipped and the Markdown
// copy can be used instead.
//
// Content file format: see faq-content.example.json next to this script.
//   - "a" is the visible answer WITHOUT any call to action.
//   - "cta" (optional) is a call to action appended to the visible answer only. Write it as a final
//     clause or sentence, so removing it leaves a complete answer.
//   - Wrap new or changed text in [[double brackets]] to highlight it yellow in the .docx
//     (reviewer "changes marked" copy). Brackets are removed from Markdown and schema output.

const fs = require('fs');
const path = require('path');

const contentPath = process.argv[2];
const outDir = process.argv[3] || '.';
if (!contentPath) {
  console.error('Usage: node build_faq.js faq-content.json [output-folder]');
  process.exit(1);
}

const C = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
if (!Array.isArray(C.categories) || !C.categories.every(c => Array.isArray(c.items) && c.items.every(it => it.q && it.a))) {
  console.error('The content file needs "categories": [{ "name", "items": [{ "q", "a", "cta" (optional) }] }]. See faq-content.example.json.');
  process.exit(1);
}
const items = C.categories.flatMap(c => c.items);
const strip = t => String(t).replace(/\[\[(.*?)\]\]/g, '$1');
const visible = it => it.cta ? String(it.a).trimEnd() + ' ' + String(it.cta).trim() : it.a;
fs.mkdirSync(outDir, { recursive: true });

// 1) FAQPage JSON-LD
const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(it => ({
    '@type': 'Question',
    name: strip(it.q),
    acceptedAnswer: { '@type': 'Answer', text: strip(it.a) }
  }))
};
const schemaPath = path.join(outDir, 'faq-schema.json');
fs.writeFileSync(schemaPath, JSON.stringify(schema, null, 2) + '\n');

// 2) Markdown
let md = `# ${strip(C.title || (C.brand + ' FAQ'))}\n\n`;
if (C.subtitle) md += `_${strip(C.subtitle)}_\n\n`;
C.categories.forEach(c => {
  md += `## ${strip(c.name)}\n\n`;
  c.items.forEach(it => { md += `### ${strip(it.q)}\n\n${strip(visible(it))}\n\n`; });
});
if ((C.links || []).length) {
  md += `## Internal links to use when publishing\n\n` + C.links.map(([t, u]) => `- ${strip(t)}: ${u}`).join('\n') + '\n\n';
}
if ((C.sources || []).length) {
  md += `## Sources checked\n\n` + C.sources.map(s => `- ${strip(s)}`).join('\n') + '\n';
}
const mdPath = path.join(outDir, 'faq-answers.md');
fs.writeFileSync(mdPath, md);

// 3) Warnings to review (sentence counting can be thrown off by abbreviations such as "U.S.")
const problems = [];
items.forEach((it, i) => {
  const v = strip(visible(it));
  const words = v.split(/\s+/).filter(Boolean).length;
  const sentences = v.split(/(?<=[.?!])\s+(?=[A-Z0-9])/).length;
  if (sentences < 2 || sentences > 5) problems.push(`Q${i + 1}: ${sentences} sentences (target 2-5)`);
  if (words < 50 || words > 120) problems.push(`Q${i + 1}: ${words} words (target 50-120)`);
  const firstWords = v.split(/(?<=[.?!])\s+(?=[A-Z0-9])/)[0].split(/\s+/).filter(Boolean).length;
  if (firstWords > 25) problems.push(`Q${i + 1}: first sentence has ${firstWords} words (target 25 or fewer)`);
  if (/[\u2014\u2013]/.test(v + it.q)) problems.push(`Q${i + 1}: contains an em or en dash`);
});

console.log(`Wrote ${schemaPath} and ${mdPath} (${items.length} questions).`);
console.log(problems.length ? 'Warnings to review:\n- ' + problems.join('\n- ') : 'Checks passed.');

// 4) Word document (optional)
// Look for docx next to this script first, then in the folder the command is run from.
let docx;
for (const from of [__filename, path.join(process.cwd(), 'package.json')]) {
  try { docx = require('module').createRequire(from)('docx'); break; } catch (e) { /* try next */ }
}
if (!docx) {
  console.log('No .docx written: the docx package was not found. Run "npm install docx@9" in ' + process.cwd() + ' and run the script again from there, or use the Markdown copy.');
  process.exit(0);
}
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, ExternalHyperlink, LevelFormat } = docx;

const runs = t => String(t).split(/(\[\[.*?\]\])/g).filter(Boolean).map(s => s.startsWith('[[')
  ? new TextRun({ text: s.slice(2, -2), highlight: 'yellow' })
  : new TextRun(s));
const P = t => new Paragraph({ spacing: { after: 120 }, children: runs(t) });
const H = (t, level, before, after) => new Paragraph({ heading: level, spacing: { before, after }, children: runs(t) });

const children = [H(C.title || (C.brand + ' FAQ'), HeadingLevel.HEADING_1, 0, 80)];
if (C.subtitle) children.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: strip(C.subtitle), italics: true, color: '555555' })] }));
C.categories.forEach(c => {
  children.push(H(c.name, HeadingLevel.HEADING_2, 320, 120));
  c.items.forEach(it => { children.push(H(it.q, HeadingLevel.HEADING_3, 200, 80)); children.push(P(visible(it))); });
});
const bullet = kids => new Paragraph({ numbering: { reference: 'bullets', level: 0 }, spacing: { after: 40 }, children: kids });
if ((C.links || []).length) {
  children.push(H('Internal links to use when publishing', HeadingLevel.HEADING_2, 320, 120));
  C.links.forEach(([t, u]) => children.push(bullet([new TextRun(strip(t) + ': '), new ExternalHyperlink({ link: u, children: [new TextRun({ text: u, style: 'Hyperlink' })] })])));
}
if ((C.sources || []).length) {
  children.push(H('Sources checked', HeadingLevel.HEADING_2, 320, 120));
  C.sources.forEach(s => children.push(bullet([new TextRun(strip(s))])));
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 34, bold: true, font: 'Arial', color: '1F4E79' }, paragraph: { spacing: { before: 240, after: 160 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 28, bold: true, font: 'Arial', color: '1F4E79' }, paragraph: { spacing: { before: 300, after: 120 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 24, bold: true, font: 'Arial', color: '000000' }, paragraph: { spacing: { before: 180, after: 60 }, outlineLevel: 2 } }
    ]
  },
  numbering: { config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '-', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 560, hanging: 280 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } }, children }]
});

Packer.toBuffer(doc).then(buf => {
  const docPath = path.join(outDir, 'faq-answers.docx');
  fs.writeFileSync(docPath, buf);
  console.log(`Wrote ${docPath}.`);
}).catch(err => { console.error('Could not write the .docx: ' + err.message); process.exit(1); });
