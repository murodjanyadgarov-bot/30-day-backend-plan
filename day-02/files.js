import { readFile, writeFile, appendFile} from "node:fs/promises";

async function main() {
    try {
    await writeFile("notes.txt", "Birinchi qator\n");

    
    await appendFile("notes.txt", "Ikkinchi qator\n");
    await appendFile("notes.txt", "Uchinchi qator\n");
    console.log("Fayl yozildi");  


    const text = await readFile("notes.txt", "utf-8")
    console.log(text)

    
} catch (err) {
    console.error("Xato:", err.message); 
} 
}

main();