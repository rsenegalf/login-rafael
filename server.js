const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Sirve el frontend
app.use(express.static(path.join(__dirname, "public")));

// API login
app.post("/api/login", (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ ok: false, message: "Faltan datos" });
  }

  if (usuario === process.env.USER_LOGIN && password === process.env.PASS_LOGIN) {
    return res.json({ ok: true });
  }

  return res.status(401).json({ ok: false });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
