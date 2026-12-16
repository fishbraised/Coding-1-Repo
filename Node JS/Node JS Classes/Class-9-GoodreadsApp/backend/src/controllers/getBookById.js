import db from "../config/db.js";
import appError from "../utils/appError.js";

const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [books] = await db.execute(`SELECT * FROM books WHERE book_id = ?`, [
      id,
    ]);
    if (books.length === 0) {
      return next(new appError("Book not found", 404));
    }

    res.json(books[0]);
    console.log("books retrieved: ", books);
  } catch (err) {
    next(err);
  }
};

export default getBookById;
