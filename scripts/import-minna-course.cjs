const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');const input=JSON.parse(fs.readFileSync(path.join(root,'content/minna_nihongo_bai1-15_full.json'),'utf8'));
const overrides=JSON.parse(fs.readFileSync(path.join(root,'content/minna-course-overrides.json'),'utf8'));
const context={document:{addEventListener(){}}};vm.createContext(context);vm.runInContext(['data.js','book-data.js','book.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),context);
function reading(text){context.sourceText=text;let s=Object.entries(overrides.reading_replacements).sort((a,b)=>b[0].length-a[0].length).reduce((s,[k,v])=>s.split(k).join(v),text);context.sourceText=s;return vm.runInContext('fullHiragana(sourceText)',context)}
const counts={lessons:0,vocabulary:0,grammar_points:0,exercises:0,conversation_lines:0};let ids=new Set();
function required(v,label){if(typeof v!=='string'||!v.trim())throw Error('Missing text: '+label);return v}
function checkedReading(text,label){let value=reading(text);if(/[一-龯ァ-ヶ]/.test(value))throw Error('Unresolved kana: '+label+' '+value);return value}
if(!Array.isArray(input.lessons)||input.lessons.length!==15)throw Error('Expected 15 lessons');
const lessons=input.lessons.map((l,i)=>{if(l.lesson!==i+1)throw Error('Lesson order invalid');counts.lessons++;counts.vocabulary+=l.vocabulary.length;
 const vocabulary=l.vocabulary.map(w=>{required(w.word,'word');required(w.meaning_vi,'meaning');return {...w}});
 const grammar=l.grammar.map(g=>{if(ids.has(g.id))throw Error('Duplicate grammar id');ids.add(g.id);counts.grammar_points++;required(g.pattern,'pattern');required(g.explanation_vi,'explanation');return {...g,examples:g.examples.map(e=>({...e,kana:checkedReading(e.kana||e.ja,g.id)}))}});
 const conversation={...l.conversation,lines:l.conversation.lines.map(x=>{counts.conversation_lines++;return {...x,kana:checkedReading(x.kana||x.ja,'conversation '+l.lesson),speaker_kana:checkedReading(x.speaker,'speaker')}})};
 const exercises=l.exercises.map(e=>{counts.exercises++;if(ids.has(e.id))throw Error('Duplicate exercise id');ids.add(e.id);if(!['multiple_choice','fill_blank','translate_vi_ja'].includes(e.type))throw Error('Unknown type');required(e.answer,'answer');required(e.question,'question');if(e.type==='multiple_choice'&&(!Array.isArray(e.options)||e.options.length<2||new Set(e.options).size!==e.options.length||!e.options.includes(e.answer)))throw Error('Invalid choices: '+e.id);return {...e,question_kana:checkedReading(e.question,e.id+' prompt'),options_kana:e.options?.map(s=>checkedReading(s,e.id+' option')),answer_kana:checkedReading(e.answer,e.id+' answer'),note_vi:overrides.question_notes[e.id]||''}});
 return {number:l.lesson,title:l.title,topic:l.topic_vi,vocabulary,grammar,conversation,exercises};});
for(let k of ['lessons','vocabulary','grammar_points','exercises'])if(counts[k]!==input.meta.counts[k])throw Error('Count mismatch '+k);
const data={counts,reading_replacements:overrides.reading_replacements,lessons};fs.writeFileSync(path.join(root,'minna-course-data.js'),'// Generated from user-provided lesson JSON; original content is preserved in content/.\nconst MINNA_COURSE_DATA='+JSON.stringify(data,null,2)+';\n');console.log('Imported course: '+JSON.stringify(counts));
