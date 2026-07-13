import express from "express";

const app = express();

app.get("/hola", (req, res) => {
    res.set("Content - Type", "text/plain"); 
    res.send("Hola desde Express!");
});

app.get("/html", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Express</title>
    </head>
    <body>
      <h1>Hola desde Express con HTML</h1>
    </body>
    </html>
  `);
});

//app.get("/", (req, res) => {
    //console.log(process.cwd());
    //res.sendFile(process.cwd() + "/public/index.html");
//});

//app.get("/style.css", (req, res) => {
    //res.sendFile(process.cwd() + "/public/style.css");
//});

app.use(express.static("public"));

app.get("/api/data", (req, res) => {
    res.json({ message: "Hola, JSON desde Express!" });
});

app.use(express.json());

let messages = [];

app.get("/api/messages", (req, res) => {
    res.json(messages);
});

app.post("/api/messages", (req, res) => {
    //console.log(req.body);
    messages.push(req.body.text);
    res.status(201).json({success: true,message: "Guardado correctamente"});
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});