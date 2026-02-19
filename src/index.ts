import express from "express";
import path from "path";
import {
  getBooks,
  getHome,
  postBook,
  searchBooks,
} from "./controllers/bookController";

const app = express();
const PORT = process.env.PORT || 4001;

// middleware for HTML form
app.use(express.urlencoded({ extended: true }));


// view engine
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));

// routes
app.get("/", getHome);
app.get("/books", getBooks);
app.get("/books/search", searchBooks);
app.post("/books", postBook);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});