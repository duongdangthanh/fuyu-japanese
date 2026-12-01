const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {kanaRomaji}=require('./scripts/kana-romaji.cjs');
const source=fs.readFileSync(__dirname+'/content/minna_no_nihongo_so_cap_1_tu_vung.md','utf8');
let n=0,expected=[];
for(let line of source.split(/\r?\n/)){let m=line.match(/^## Bài (\d+)\s*$/);if(m){n=+m[1];expected.push([]);continue}if(!n||!line.startsWith('|'))continue;let cells=line.slice(1,line.endsWith('|')?-1:undefined).split('|').map(s=>s.trim());if(cells[0]==='Từ vựng'||cells.every(c=>/^[:\-\s]*$/.test(c)))continue;expected[n-1].push(cells)}
const data=vm.runInNewContext(fs.readFileSync(__dirname+'/book-data.js','utf8')+'\nJSON.stringify({lessons:MINNA_BOOK_DATA,source:MINNA_BOOK_SOURCE})');const actual=JSON.parse(data);
assert.equal(actual.source.total,998);assert.equal(actual.lessons.length,25);assert.deepEqual(actual.lessons.map(l=>l.entries.map(e=>e.slice(0,3))),expected);
for(let lesson of actual.lessons){assert.equal(new Set(lesson.entries.map(e=>e[0]+'|'+e[1])).size,lesson.entries.length);for(let entry of lesson.entries){assert(entry[3]);assert(!/[ぁ-ゖァ-ヶ一-龯]/.test(entry[3]),'Unconverted reading: '+entry);assert.equal(entry[3],kanaRomaji(entry[0]));}}
for(let [kana,romaji] of [['きって','kitte'],['がっこう','gakkou'],['きゃく','kyaku'],['びょういん','byouin'],['コンピューター','konpyuutaa'],['パーティー','paatii'],['キャッシュカード','kyasshukaado'],['おばあさん','obaasan'],['こんにちは','konnichiwa'],['おなまえは？','onamae wa?'],['えっ','e!'],['ローマじ','roomaji'],['ニューヨーク','nyuuyooku']])assert.equal(kanaRomaji(kana),romaji);
console.log('PASS: all 998 rows match the supplied Markdown exactly; 25 lessons, zero missing/duplicate rows, complete romaji and kana edge cases.');
