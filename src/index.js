const TaxFormFiller = require('./app'); 
const path = require('path');
const fs = require('fs/promises');

async function run() {
    try {
      
        const specPath = path.join(__dirname, '../specs/f1040-2023.json');
        const dataPath = path.join(__dirname, './sample-data/user-123.json');
        const inputPdf = path.join(__dirname, './output/1040-blank.pdf');
        const outputPdf = path.join(__dirname, './output/1040-filled.pdf');

      
        const spec = JSON.parse(await fs.readFile(specPath, 'utf8'));
        const userData = JSON.parse(await fs.readFile(dataPath, 'utf8'));

        const filler = new TaxFormFiller(spec, userData);

        console.log(' Processing Tax Form...');
        await filler.fill(inputPdf, outputPdf);
        
        console.log(' Success!');
        console.log(' Result saved to: src/output/1040-filled.pdf');
        
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error(' File Missing:', error.path);
            console.log('Check if your PDF is actually named 1040-blank.pdf and is inside src/output/');
        } else {
            console.error('Error:', error.message);
        }
    }
}

run();