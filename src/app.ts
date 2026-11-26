import express from "express";
import config from "./config";
import { initDB } from "./utils/db/initDB";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import { successResponse } from "./utils/customResponse/successResponse";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  successResponse(res, 200, true, "this is root route");
});

app.use(globalErrorHandler);

export default app;
