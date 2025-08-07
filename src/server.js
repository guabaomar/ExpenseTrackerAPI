import express from "express";
import dotenv from "dotenv";
import { initDB } from "./config/db.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import rateLimiter from "./middleware/rateLimiter.js";
import job from "./config/cron.js";


if (process.env.NODE_ENV === "production") job.start();
dotenv.config();

const app = express();


app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(rateLimiter);
app.use(express.json());




// our custom simple middleware
// app.use((req, res, next) => {
//   console.log("Hey we hit a req, the method is", req.method);
//   next();
// });

const PORT = process.env.PORT || 5001;


app.use("/api/transactions", transactionsRoute);

app.get("/", (req, res) => {
  res.send("Hello from the backend server!");
});



initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is up and running on PORT:", PORT);
  });
});