import express from "express";
import getAllAuthors from "../controllers/getAllAuthors.js";
import getBooksByAuthor from "../controllers/getBooksByAuthor.js";
import getAuthorStatistics from "../controllers/getAuthorStatistics.js";

const authorsRouter = express.Router();

authorsRouter.get("/", getAllAuthors);
authorsRouter.get("/:authorId/books", getBooksByAuthor);
authorsRouter.get("/statistics", getAuthorStatistics);

export default authorsRouter;
