import express from "express";
import config from "./config";
import { initDB } from "./utils/db/initDB";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "root route", author: "nafis" });
});

export default app;
