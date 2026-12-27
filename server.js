const { Server } = require("socket.io");
const port = process.env.PORT || 3000;
const io = new Server(port, { cors: { origin: "*" } });

let waiting = null;

io.on("connection", (socket) => {
  if (waiting) {
    const room = "r_" + socket.id;
    socket.join(room);
    waiting.join(room);
    io.to(room).emit("matched", { room });
    waiting = null;
  } else {
    waiting = socket;
  }

  socket.on("move", (data) => socket.to(data.room).emit("move", data));
  socket.on("disconnect", () => { if (waiting === socket) waiting = null; });
});

