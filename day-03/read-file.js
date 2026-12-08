import { readFile } from 'node:fs/promises';

async function main() {
    try {
        const text = await readFile ('./event-loop.js', 'utf-8');
        console.log('Fayl uzunligi: ', text.length);
    } catch (err) {
        if (err.code === 'ENDENT') {
            console.log('Fayl topilmadi!');
        } else {
            throw err;
        }
    }
}

main();