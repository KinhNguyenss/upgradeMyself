const fs = require('fs');
const content = fs.readFileSync('src/data/content.js', 'utf-8').split('\n');

const missing = [
  'falsy-values',           'function-constructor',
  'bom-overview',           'bom-location',
  'bom-history',            'bom-navigator',
  'bom-screen',             'dom-overview',
  'dom-get-elements',       'dom-attributes',
  'dom-content',            'dom-style-class',
  'dom-manipulation',       'events-overview',
  'events-handling',        'events-object',
  'events-prevent-default', 'events-propagation',
  'events-delegation',      'conditions',
  'loops',                  'closure',
  'math-number',            'map-set',
  'json',                   'web-storage'
];

missing.forEach(key => {
    const searchStr = `"${key}": {`;
    const idx = content.findIndex(line => line.includes(searchStr));
    if(idx !== -1) {
        // find content array
        let contentArrIdx = idx;
        while (!content[contentArrIdx].includes('content: [')) {
            contentArrIdx++;
        }
        console.log(`Key: ${key}, content starts at: ${contentArrIdx + 1}`);
    }
});
