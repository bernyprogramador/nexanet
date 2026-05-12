uconst fs = require('fs');
const path = require('path');

const replacements = {
  'navy-950': 'custom-black',
  'navy-900': 'custom-navy',
  'navy-800': 'custom-navy',
  'navy-600': 'custom-blue',
  'navy-400': 'custom-bright',
  'navy-200': 'custom-light',
  'navy-50': 'gray-100',
};

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('src');
let changed = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  for (const [key, value] of Object.entries(replacements)) {
    const regex = new RegExp(key, 'g');
    content = content.replace(regex, value);
  }
  
  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    changed++;
    console.log(`Updated ${file}`);
  }
});

console.log(`Finished. Updated ${changed} files.`);
