import express from "express";
import booksRouter from "./routes/booksRoutes.js";
import authorsRouter from "./routes/authorsRoutes.js";
import db from "./config/db.js";

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use("/books", booksRouter);
app.use("/authors", authorsRouter);

// const testFunction = () => {
//   const connection = db.getConnection();
//   if (connection) {
//     console.log("Database connection successful");
//   } else {
//     console.error("Database connection failed");
//   }
// };

// testFunction();

app.listen(port, () => {
  console.log(`Server running on port:${port}...`);
});
