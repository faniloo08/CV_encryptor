import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

const API_URL = 'http://localhost:3000/api/extract-cv-upload';
// Create a dummy PDF file for testing if one doesn't exist
const TEST_PDF_PATH = 'test-cv.pdf';

async function createDummyPdf() {
    if (!fs.existsSync(TEST_PDF_PATH)) {
        console.log("Creating dummy PDF...");
        // This is a very minimal PDF header/trailer, likely not valid for real PDF parsers but enough to pass file checks
        // For real testing, user should provide a real PDF.
        // Let's just write some text, OpenRouter might reject it if it validates PDF structure rigorously.
        // Better to ask user for a path or use a known existing file if possible.
        // For now, let's create a text file mimicking a PDF for the upload mechanism test.
        fs.writeFileSync(TEST_PDF_PATH, '%PDF-1.4\n%EOF');
    }
}

async function testUpload() {
    if (!fs.existsSync(TEST_PDF_PATH)) {
        console.log(`Please place a test PDF at ${TEST_PDF_PATH} for full testing.`);
        await createDummyPdf();
    }

    const form = new FormData();
    form.append('file', fs.createReadStream(TEST_PDF_PATH));
    form.append('hints', 'Ceci est un test');

    console.log(`Uploading ${TEST_PDF_PATH} to ${API_URL}...`);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: form
        });

        const data = await response.json();
        console.log('Response status:', response.status);
        console.log('Response data:', JSON.stringify(data, null, 2));

    } catch (error) {
        console.error('Test failed:', error);
    }
}

testUpload();
