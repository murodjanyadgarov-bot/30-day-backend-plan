import { readFile }  from 'node:fs/promises';

async function main() {
    const files = [ './event-loop.js', 'read-file.js', './package.json'];
    const contents = await Promise.all(
        files.map((f) => readFile(f, 'utf-8'))
    );
    contents.forEach((text, i) => {
        console.log(files[i], '>', text.length, 'belgi')
    })
}

main();