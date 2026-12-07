import path from "node:path";

const p = path.join("day-02", "files", "notes.txt");
console.log(p);
console.log(path.basename(p)); 
console.log(path.extname(p));