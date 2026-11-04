import express from "express";
import getAllAuthors from "../controllers/getAllAuthors.js";
import getBooksByAuthor from "../controllers/getBooksByAuthor.js";

const authorsRouter = express.Router();

authorsRouter.get("/", getAllAuthors);
authorsRouter.get("/:authorId/books", getBooksByAuthor);

export default authorsRouter;
