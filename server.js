console.log("el archivo server.js se esta ejecutando...");
const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "pages")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "index.html"));
});
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

app.get("/babbage", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "babbage.html"));
});

app.get("/berners-lee", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "berners-lee.html"));
});

app.get("/clarke", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "clarke.html"));
});

app.get("/hamilton", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "hamilton.html"));
});

app.get("/hopper", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "hopper.html"));
});

app.get("/lovelace", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "lovelace.html"));
});

app.get("/turing", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "turing.html"));
});

// En caso de ruta no encontrada (opcional)
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "pages", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});