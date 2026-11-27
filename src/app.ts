import express from "express";
import config from "./config";
import { initDB } from "./utils/db/initDB";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import { successResponse } from "./utils/customResponse/successResponse";
import authRouter from "./modules/auth/auth.route";
import { eventRouter } from "./modules/event/event.route";

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventRouter);

app.get("/", (req, res) => {
  successResponse(res, 200, true, "this is root route");
});

app.use(globalErrorHandler);

export default app;
