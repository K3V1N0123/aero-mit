import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => res.render("home"));
app.get("/about", (req, res) => res.render("about"));
app.get("/gallery", (req, res) => res.render("gallery"));
app.get("/team", (req, res) => res.render("team"));
app.get("/contact", (req, res) => res.render("contact"));

app.listen(port, () => {
  console.log(`🚀 Aeromit running at http://localhost:${port}`);
});
