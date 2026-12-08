import { readFile, writeFile } from "node:fs/promises";

const FILE = "todos.json";
const command = process.argv[2];
const text = process.argv[3];

async function loadTodos() {
  try {
    const data = await readFile(FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") {
    return []; // fayl hali yo'q: bo'sh ro'yxat bilan boshlaymiz
  }
  throw err;
}
}
async function saveTodos(todos) {
  await writeFile(FILE, JSON.stringify(todos, null, 2));
}

async function main() {
  const todos = await loadTodos();

  if (command === "add") {
   if (!text) {
    console.log("Matn kiriting");
   } else {
     todos.push({ id: todos.length + 1, text: text });
      await saveTodos(todos)
    console.log(`Qo'shildi: ${text}`)
   }
} else if (command === "list") {
    if (todos.length === 0) {
    console.log("Vazifalar yo'q"); 
  } else {
      todos.forEach((todo, index) => {
   console.log(`${index + 1}. ${todo.text}`)
      });
    }
     } else {
        console.log("Buyruqlar: add yoki list")
}
}

main().catch((err) => {
    console.error("Xatolik:", err.message);
    process.exit(1);
})