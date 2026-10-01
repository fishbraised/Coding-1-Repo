import express from "express";
import db from "./config/db.js";
import booksRouter from "./routes/booksRoutes.js";

const app = express();
const port = process.env.PORT || 3000;

// Does process.env.PORT require .env and dotenv to exist?

app.use("/books", booksRouter);

app.listen(port, () => {
  console.log(`Server running on port:${port}...`);
});

// const testDBConnection = async () => {
//   try {
//     const connection = await db.getConnection();
//     console.log("MySQL connected successfully...");

//     connection.release();
//   } catch (err) {
//     console.log("MySQL connection failed...", err.message);
//   }
// };
// testDBConnection();
