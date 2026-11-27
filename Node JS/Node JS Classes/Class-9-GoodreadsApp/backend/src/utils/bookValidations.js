const bookValidations = (body) => {
  const {
    title,
    author_id,
    rating,
    ratings_count,
    reviews_count,
    pages_count,
    language,
    price,
    available_at,
  } = body;

  const errors = [];

  // Required title
  if (!title || title.trim() === "") {
    errors.push("title is missing...");
  } else if (title.trim().length > 250) {
    errors.push("title exceeding 250 chars...");
  }

  // Required author_id
  if (!author_id) {
    errors.push("author_id is missing...");
  } else if (!Number.isInteger(author_id) || author_id <= 0) {
    errors.push("author_id must be a valid integer...");
  }

  // Required [average] rating
  if (rating === undefined || rating === null) {
    errors.push("rating is missing...");
  } else if (typeof rating !== "number" || rating < 0 || rating > 5) {
    errors.push("rating must be a valid integer between 0-5...");
  }

  // Non-negative ratings_count
  if (ratings_count) {
    if (!Number.isInteger(ratings_count) || ratings_count < 0) {
      errors.push("ratings_count must be a valid non-negative integer...");
    }
  }

  // Non-negative reviews_count
  if (reviews_count) {
    if (!Number.isInteger(reviews_count) || reviews_count < 0) {
      errors.push("reviews_count must be a valid non-negative integer...");
    }
  }

  // Required & non-negative pages_count
  if (!pages_count) {
    errors.push("pages_count is missing...");
  } else if (!Number.isInteger(pages_count) || pages_count <= 0) {
    errors.push("pages_count must be a valid non-negative integer...");
  }

  // Required language
  if (!language || language.trim() === "") {
    errors.push("language is missing...");
  } else if (typeof language !== "string") {
    errors.push("language must be a valid string...");
  } else if (language.trim().length > 50) {
    errors.push("language exceeding 50 chars...");
  }

  // Required price
  if (!price) {
    errors.push("price is missing...");
  } else if (typeof price !== "number" || price < 0) {
    errors.push("price must be a valid non-negative integer...");
  }

  // Required available_at
  if (!available_at || available_at.trim() === "") {
    errors.push("available_at is missing...");
  } else if (typeof available_at !== "string") {
    errors.push("available_at must be a valid string...");
  } else if (available_at.trim().length > 50) {
    errors.push("available_at exceeding 50 chars...");
  }

  return errors;
};

export default bookValidations;
