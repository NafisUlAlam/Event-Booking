import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticateUser } from "../../middleware/authMiddleware";

export const eventRouter = Router();

eventRouter.post("/", authenticateUser, eventController.createEvent);
