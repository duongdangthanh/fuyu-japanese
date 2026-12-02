const fs=require('fs'),vm=require('vm'),assert=require('assert');let nodes={},saved=null;const node=()=>({innerHTML:'',textContent:'',classList:{add(){},remove(){}},matches(){return false}});const context={console,Date,Math,JSON,Set,Blob,URL,setTimeout,location:{hash:''},localStorage:{getItem(){return saved},setItem(k,v){saved=v}},window:{scrollTo(){},addEventListener(){}},document:{querySelector(s){return nodes[s]??=node()},querySelectorAll(){return []},addEventListener(){}},assert};vm.createContext(context);vm.runInContext(['data.js','lessons.js','reflex.js','drills.js','book-data.js','book.js','minna-course-data.js','minna-course.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')+`
assert.equal(COURSE.length,47);
openLesson('hira-0'); let p=state.lessons['hira-0'];
assert.equal(p.stage,'learn');
for(let i=0;i<5;i++) $('#lesson-next').onclick();
assert.equal(p.stage,'practice');
$('#lesson-next').onclick();assert.equal(p.index,0,'practice requires reveal');
for(let i=0;i<5;i++){ $('#lesson-reveal').onclick(); $('#lesson-next').onclick(); }
assert.equal(p.stage,'test');assert.equal(p.order.length,5);
p.answers=[true,true,true,false,false];finishLessonTest();assert.equal(p.done,false);assert.equal(p.best,60);
$('#lesson-restart').onclick();assert.equal(p.stage,'learn');assert.equal(p.answers.length,0);
p.answers=[true,true,true,true,false];finishLessonTest();assert.equal(p.done,true);assert.equal(p.best,80);assert.equal(state.known.length,5);assert.equal(state.xp,25);
finishLessonTest();assert.equal(state.xp,25,'no duplicate completion rewards');
assert.equal(nextLesson().id,'hira-1');
openLesson('vocab-0');p=progressFor(activeLesson);p.answers=activeLesson.items.map(()=>true);finishLessonTest();assert.equal(Object.keys(state.reviews).length,6);
openLesson('grammar-0');p=progressFor(activeLesson);p.answers=[true];finishLessonTest();assert.deepEqual(state.grammar,[0]);
const restored=validateLessonProgress(JSON.parse(localStorage.getItem()).lessons);assert(restored['hira-0'].done);assert.equal(restored['grammar-0'].stage,'result');assert.deepEqual(validateLessonProgress(null),{});
console.log('PASS: 47 lessons, learning stages, reveal gating, pass/fail, retry, completion rewards, next lesson, vocabulary scheduling, grammar progress, backup round-trip.');
`,context);
