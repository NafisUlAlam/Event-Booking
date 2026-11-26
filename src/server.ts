import express from "express";
import config from "./config";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "root route", author: "nafis" });
});

app.listen(config.port, () => {
  console.log(`server running at port ${config.port}`);
});
