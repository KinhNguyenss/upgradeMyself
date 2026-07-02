const fs = require('fs');
const content = fs.readFileSync('src/data/content.js', 'utf-8');

const regex = /\"([a-zA-Z0-9\-]+)\":\s*\{\s*id:/g;
let match;
let sectionsArray = [];
while ((match = regex.exec(content)) !== null) {
    sectionsArray.push(match[1]);
}

let missing = [];
for (let section of sectionsArray) {
    const sectionStart = content.indexOf(`"${section}": {`);
    const contentArrStart = content.indexOf(`content: [`, sectionStart);
    if (contentArrStart !== -1) {
        // extract the first block type
        const contentStr = content.substring(contentArrStart, contentArrStart + 300);
        const matchType = contentStr.match(/type:\s*"([^"]+)"/);
        if (matchType && matchType[1] !== 'concept') {
            missing.push(section);
        }
    }
}
console.log("Sections without 'concept' as first block:", missing.length, missing);
