const { PDFDocument, StandardFonts } = require('pdf-lib');
const { JSONPath } = require('jsonpath-plus');
const fs = require('fs/promises');

class TaxFormFiller {
    constructor(spec, data) {
        this.spec = spec;
        this.data = data;
    }

    async fill(inputPath, outputPath) {
        const pdfBytes = await fs.readFile(inputPath);
        const pdfDoc = await PDFDocument.load(pdfBytes);
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const pages = pdfDoc.getPages();

        for (const pageSpec of this.spec.pages) {
            const page = pages[pageSpec.pageNumber - 1];
            for (const field of pageSpec.fields) {
                const value = JSONPath({ path: field.dataPath, json: this.data })[0];
                if (value) {
                    page.drawText(String(value), {
                        x: field.rect.x,
                        y: field.rect.y,
                        size: field.format.fontSize || 10,
                        font: font
                    });
                }
            }
        }
        const savedBytes = await pdfDoc.save();
        await fs.writeFile(outputPath, savedBytes);
    }
}

module.exports = TaxFormFiller;