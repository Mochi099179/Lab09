import { Request, Response } from "express";
import { addBook,readBooks, searchBooksByName } from "../services/fileDb";

export function getHome(req: Request, res:Response){
    return res.render("home");
}

export function getBooks(req: Request, res: Response){
    const books = readBooks();
    return res.render("books", { books, q: "" });
}
export function searchBooks(req: Request, res: Response){
    const name = String(req.query.name ?? "");
    const books = searchBooksByName(name);
    return res.render("books", { books, q: name });
}

export function postBook(req: Request, res: Response){
    try {
    const bookName = String(req.body.bookName ?? "").trim();
    if (!bookName) return res.status(400).send("bookName is required");

    addBook(bookName);
    return res.redirect("/books");
    } catch (err){
        console.error(err);
        return res.status(500).send("Server error");
    }
    
}