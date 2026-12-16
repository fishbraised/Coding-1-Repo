import express from "express";
import { moviesRouter } from "./routes/moviesRouter.js";
import { testRouter } from "./routes/testRouter.js";

const App = express();
const PORT = 3500;

App.use((req, res, next) => {
  console.log(
    `Global logger: action logged at ${new Date().toLocaleString()} ${req.url} ${req.method}`,
  );
  next();
});

App.use((req, res, next) => {
  console.log("Global middleware 2");

  // if (!req.headers.authorization) {
  //   console.log("Unauthorized user.");
  //   return res.json({ error: "Unauthorized user." });
  // }
  next();
});

App.use("/movies", moviesRouter);
App.use("/test", testRouter);

App.get("/", (req, res) => {
  console.log("Response sent");
  res.send("Hello from Express!");
});

App.use((req, res, next) => {
  console.log("Global middleware 3");

  next();
});

const errorHandler = (err, req, res, next) => {
  console.log("err: ", err);
};

App.use(errorHandler);

App.listen(PORT, () => {
  console.log(`Server running on port:${PORT}...`);
});
