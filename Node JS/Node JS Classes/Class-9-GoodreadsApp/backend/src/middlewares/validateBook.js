import appError from "../utils/appError.js";
import bookValidations from "../utils/bookValidations.js";

export const validateBook = (req, res, next) => {
  console.log("validateBook middleware executed...");
  const errors = bookValidations(req.body);

  if (errors.length > 0) {
    return next(new appError(errors.join(", "), 400));
  }
  next(); // is this necessary here this other next()?
};
