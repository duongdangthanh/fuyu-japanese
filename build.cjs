const fs = require('node:fs');
const path = require('node:path');
require('./scripts/import-minna.cjs');
require('./scripts/import-minna-course.cjs');
const files = ['index.html', 'style.css', 'data.js', 'lessons.js', 'reflex.js', 'drills.js', 'reading.js', 'book-data.js', 'book.js', 'minna-course-data.js', 'minna-course.js', 'app.js'];
const output = path.join(__dirname, 'dist');
fs.mkdirSync(output, { recursive: true });
for (const file of files) fs.copyFileSync(path.join(__dirname, file), path.join(output, file));
console.log(`Built ${files.length} static assets into dist/`);
