const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');

const generatedDirectories = [
  'allure-results',
  'allure-report',
];

for (const directory of generatedDirectories) {
  const directoryPath = path.join(
    projectRoot,
    directory
  );

  if (fs.existsSync(directoryPath)) {
    fs.rmSync(directoryPath, {
      recursive: true,
      force: true,
    });

    console.log(`Removed: ${directory}`);
  }
}

console.log('Allure generated files cleaned.');
console.log('Execution history preserved.');
