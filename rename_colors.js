import fs from 'fs';
import path from 'path';

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let newContent = content
        .replace(/--color-pink/g, '--color-orange')
        .replace(/--color-coral/g, '--color-red')
        .replace(/color="pink"/g, 'color="orange"')
        .replace(/color="coral"/g, 'color="red"')
        .replace(/\.color-pink/g, '.color-orange')
        .replace(/\.color-coral/g, '.color-red');
        
      newContent = newContent
        .replace(/--color-orange: #FFD6E0;/g, '--color-orange: #F4A261;')
        .replace(/--color-red: #EF476F;/g, '--color-red: #E63946;');
        
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent);
        console.log('Updated ' + fullPath);
      }
    }
  }
}
replaceInDir('./deck-app/src');
