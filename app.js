const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.render("index");
});


app.post("/cadastrar", (req, res) => {
  const nome = (req.body.nomezinho || "").trim();
  const sobrenome = (req.body.sobrenome || "").trim();
  const cidade = (req.body.cidade || "").trim();

  
  const dadosUsuario = `${nome} ${sobrenome} - ${cidade}`;

  res.render("resultado", { dadosUsuario });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});