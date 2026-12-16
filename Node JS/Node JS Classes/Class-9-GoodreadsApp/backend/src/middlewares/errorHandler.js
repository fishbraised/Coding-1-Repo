const errorHandler = (err, req, res, next) => {
  res
    .status(err.statusCode || 500)
    .json({ error: err.message || "Database Error" });
  console.error("Error connecting to the database:", err);
};

export default errorHandler;
