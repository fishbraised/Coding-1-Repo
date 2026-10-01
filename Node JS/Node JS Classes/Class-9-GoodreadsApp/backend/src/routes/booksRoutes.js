import express from "express";
import getBooks from "../controllers/getBooks.js";

const booksRouter = express.Router();

booksRouter.get("/", getBooks);

export default booksRouter;
