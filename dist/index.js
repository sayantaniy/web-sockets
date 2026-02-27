import WebSocket, { WebSocketServer } from 'ws';
import http from 'http';
const server = http.createServer((req, res) => {
    console.log(Date.now(), req.url);
    res.end('Hello World\n');
});
const wss = new WebSocketServer({ server });
wss.on('connection', (socket) => {
    socket.on('error', console.error);
    //if one user sends a mesaage you broadcast it to everyone
    socket.on('message', (message, isBinary) => {
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) { //if the client is open to them
                client.send(message, { binary: isBinary }); //send the message
            }
        });
    });
    socket.send("Hello from the server!"); //as soon as the user connects, send them a message
});
server.listen(8080, () => {
    console.log('Server is listening on port 8080');
});
//# sourceMappingURL=index.js.map