import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const PORT = 3000;

const server = createServer(async (req, res) => {
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Salom, Node!");
    } else if (res.method === "GET" && req.url === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "ok" }));
    } else if (req.method === "GET" && req.url === "/todos") {
        try {
            const data = await readFile("todos.json", "utf-8");
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(data);
        } catch (err) {
            if (err.code === "ENOENT") {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end("[]");
            } else {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Server xatosi" }));
            }
        }
    } else {
        res.writeHead(404, { "Content-Type": "appliaction/json" });
        res.end(JSON.stringify({ error: "Topilmadi" }));
    }
});
server.listen(PORT, () => {
    console.log(`Server ishga tushdi: http://localhost:${PORT}`)
});
