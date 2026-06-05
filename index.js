// Creacion y configuracion del servidor
const http = require("node:http");
const app = require("./src/app");

// Configuracion del fichero .env
require("dotenv").config();

// Creacion del servidor
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;
server.listen(PORT);

// Listeners
server.on("listening", () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});

server.on("error", (error) => {
    console.log(error);
});