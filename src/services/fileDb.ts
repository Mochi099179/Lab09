import fs from "fs";
import path from "path";
import { Book } from "../models/Book";

type DbShape = { books: Book[] };
const dbPath = path.join(process.cwd(), "data", "books.json");

function readDb(): DbShape {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dbPath)) {
    const init: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(init, null, 2), "utf-8");
    return init;
  }

  const text = fs.readFileSync(dbPath, "utf-8").trim();
  if (text.length === 0) {
    const init: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(init, null, 2), "utf-8");
    return init;
  }
  const parsed = JSON.parse(text) as DbShape;

  if (!parsed || !Array.isArray(parsed.books)) {
    const init: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(init, null, 2), "utf-8");
    return init;
  }
  return parsed;
}
function writeDb(db: DbShape){
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}
export function readBooks(): Book[] {
    return readDb().books;
}
export function addBook(bookName: string): Book {
    const name = (bookName ?? "").trim();
    if (!name) throw new Error("bookName is required");

    const db = readDb();
    const maxNo = db.books.length ? Math.max(...db.books.map(b => b.bookNo)) : 0;

    const newBook: Book = { bookNo: maxNo +1, bookName: name};
    db.books.push(newBook);
    writeDb(db);
    
    return newBook;
}
export function searchBooksByName(name: string): Book[] {
    const q = (name ?? "").trim().toLowerCase();
    const books = readBooks();
    if (!q) return books;
    return books.filter(b => b.bookName.toLowerCase().includes(q));
}