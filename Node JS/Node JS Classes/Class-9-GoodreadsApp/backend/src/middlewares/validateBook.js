export const validateBook = (req, res, next) => {
  console.log("validateBook middleware executed...");
  const errors = bookValidations(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};
