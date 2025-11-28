import express from "express";
import bodyParser from "body-parser";
// import { dirname } from "path";
// import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// const __dirname = dirname(fileURLToPath(import.meta.url));
//to use the dirname it would be like res.sendFile(__dirname + "/public/index.html");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("homePage.ejs");
});

app.get("/learn", (req, res) => {
    res.render("learnPage.ejs");
});

app.get("/prospects", (req, res) => {
    res.render("prospects.ejs");
});

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});