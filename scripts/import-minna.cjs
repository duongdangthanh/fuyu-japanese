const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {kanaRomaji}=require('./kana-romaji.cjs');
const root=path.join(__dirname,'..');
const input=path.join(root,'content','minna_no_nihongo_so_cap_1_tu_vung.md');
const source=fs.readFileSync(input,'utf8');
let lesson=null;const lessons=[];
for(const [i,line] of source.split(/\r?\n/).entries()){
 const heading=line.match(/^## Bài (\d+)\s*$/);
 if(heading){lesson={number:Number(heading[1]),entries:[]};lessons.push(lesson);continue;}
 if(!lesson||!line.startsWith('|'))continue;
 const cells=line.slice(1,line.endsWith('|')?-1:undefined).split('|').map(s=>s.trim());
 if(cells[0]==='Từ vựng'||cells.every(c=>/^[:\-\s]*$/.test(c)))continue;
 if(cells.length!==3||!cells[0]||!cells[2])throw Error(`Invalid vocabulary row at source line ${i+1}`);
 lesson.entries.push([...cells,kanaRomaji(cells[0])]);
}
if(lessons.length!==25||lessons.some((l,i)=>l.number!==i+1||!l.entries.length))throw Error('Expected lessons 1–25, each with vocabulary.');
const total=lessons.reduce((n,l)=>n+l.entries.length,0);
const meta={file:'minna_no_nihongo_so_cap_1_tu_vung.md',total,sha256:crypto.createHash('sha256').update(source).digest('hex')};
const output='// Generated from the user-provided Markdown. Preserve all source rows.\nconst MINNA_BOOK_SOURCE='+JSON.stringify(meta)+';\nconst MINNA_BOOK_DATA='+JSON.stringify(lessons,null,2)+';\n';
fs.writeFileSync(path.join(root,'book-data.js'),output);
console.log(`Imported ${total} vocabulary entries across ${lessons.length} lessons.`);
