import express from "express";
import booksRouter from "./routes/booksRoutes.js";
import authorsRouter from "./routes/authorsRoutes.js";
import db from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use("/books", booksRouter);
app.use("/authors", authorsRouter);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port:${port}...`);
});

// client side errors
// invalid book details/bad request (400)
// unauthorized/not logged in user (401)
// user is not allowed to perform an action---this comes under forbidden (403)
// book doesn't exist/not found (404)

// server side errors
// database server is unavailable (503)
// SQL query failed (500)
// general programming errors (500)
// server/package internal problems like express not working properly (500)

// const testFunction = () => {
//   const connection = db.getConnection();
//   if (connection) {
//     console.log("Database connection successful");
//   } else {
//     console.error("Database connection failed");
//   }
// };

// testFunction();
