import express from "express";
import { WebSocket, WebSocketServer } from "ws";
const app = express();
const httpServer = app.listen(8080, () => {
    console.log("HTTP server is listening on port 8080");
});
app.get("/", (req, res) => {
    res.send("Hello World");
});
const wss = new WebSocketServer({ server: httpServer });
wss.on('connection', function connection(socket) {
    socket.on("error", console.error);
    socket.on("message", function message(data, isBinary) {
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary });
            }
        });
    });
    socket.send("Connected to ws server");
});
//# sourceMappingURL=e.index.js.map