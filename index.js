const express = require("express");
const app = express();

// app.use((req, res) => {
//   console.log("New request received:");
//   res.send("Hello, Express!");
// });

// localhost:8080/anime - send string

app.get("/", (req, res) => {
  res.send("Welcome to the Anime and Manga API!");
});

app.get("/anime", (req, res) => {
  res.send("Naruto, One Piece, Attack on Titan");
});

app.post("/anime", (req, res) => {
  res.send("POST request received at the root path.");
});

app.get("/manga", (req, res) => {
  res.send("Berserk, Death Note, Fullmetal Alchemist");
});

app.get("/blog/:title", (req, res) => {
  //   console.log(req.params);
  const { title } = req.params;
  res.send(`This is a blog about ${title}`);
});

app.get("/users/:username/books/:bookId", (req, res) => {
  const { username, bookId } = req.params;
  res.send(`User: ${username}, Book ID: ${bookId}`);
});

app.get("/search", (req, res) => {
  //   console.log(req.query);
  const { q } = req.query;
  if (!q) {
    return res.send("Please provide a search query using the 'q' parameter.");
  }
  res.send(`You searched for: ${q}`);
});

app.use((req, res) => {
  res.send("404 Not Found: The requested resource does not exist.");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
