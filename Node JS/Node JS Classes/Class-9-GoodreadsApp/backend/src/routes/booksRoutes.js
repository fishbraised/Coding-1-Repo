import express from "express";
import getAllBooks from "../controllers/getAllBooks.js";
import getBookById from "../controllers/getBookById.js";
import getBookStatistics from "../controllers/getBookStatistics.js";
import createBook from "../controllers/createBook.js";
import updateBook from "../controllers/updateBook.js";
import deleteBook from "../controllers/deleteBook.js";
import { validateBook } from "../middlewares/validateBook.js";

const booksRouter = express.Router();

booksRouter.get("/", getAllBooks);
booksRouter.get("/statistics", getBookStatistics);
booksRouter.get("/:id", getBookById);

booksRouter.post("/", validateBook, createBook);
booksRouter.put("/:id", validateBook, updateBook);
booksRouter.delete("/:id", deleteBook);

export default booksRouter;
