import db from "../config/db.js";

const getAllBooks = async (req, res, next) => {
  const {} = req.query;

  // Search
  // Minimum rating
  // Language
  // Max price ($)

  try {
    const [books] = await db.query(
      `
        SELECT
          b.book_id,
          b.title,
          b.rating,
          b.ratings_count,
          b.reviews_count,
          b.description,
          b.pages_count,
          b.date_of_publication,
          b.language,
          b.price,
          b.available_at,
          a.author_id,
          a.name AS author_name
        FROM books b
        JOIN authors a
        ON a.author_id = b.author_id
        ORDER BY b.book_id ASC
      `,
    );

    res.json(books);
    console.log("books retrieved: ", books);
  } catch (err) {
    next(err);
  }
};

export default getAllBooks;

// Syntax: db.query(sql, values)

// Syntax: db.execute(sql, values)

// When there are too many controllers, you can make several controllers here.
