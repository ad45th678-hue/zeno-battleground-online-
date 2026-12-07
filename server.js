const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
app.use(express.static("."));

const players = new Map();
io.on("connection", socket => {
  players.set(socket.id, {
    id: socket.id, x: (Math.random() - .5) * 12,
    z: (Math.random() - .5) * 12, rot: 0, hp: 100,
    color: ["#31a8ff", "#ffae35", "#8b6cff", "#4bd18b"][Math.floor(Math.random()*4)]
  });
  socket.emit("welcome", { id: socket.id, players: [...players.values()] });
  socket.broadcast.emit("playerJoined", players.get(socket.id));

  socket.on("move", data => {
    const p = players.get(socket.id);
    if (!p || !Number.isFinite(data.x) || !Number.isFinite(data.z) || !Number.isFinite(data.rot)) return;
    p.x = Math.max(-90, Math.min(90, data.x));
    p.z = Math.max(-90, Math.min(90, data.z));
    p.rot = data.rot;
    socket.broadcast.emit("playerMoved", p);
  });

  socket.on("shoot", data => {
    const p = players.get(socket.id);
    if (!p) return;
    io.emit("shot", { id: socket.id, x: p.x, z: p.z, rot: p.rot, stamp: Date.now() });
  });

  socket.on("disconnect", () => {
    players.delete(socket.id);
    io.emit("playerLeft", socket.id);
  });
});

server.listen(PORT, () => console.log(`Zeno Battleground running on port ${PORT}`));
