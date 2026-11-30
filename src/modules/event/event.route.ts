import { Router } from "express";
import { eventController } from "./event.controller";
import { authenticateUserWrapper } from "../../middleware/authMiddleware";

export const eventRouter = Router();

eventRouter.post(
  "/",
  authenticateUserWrapper("organizer"),
  eventController.createEvent,
);

eventRouter.get("/", eventController.getAllEvents);

eventRouter.get("/:id", eventController.getEventById);

eventRouter.patch(
  "/:id",
  authenticateUserWrapper("organizer"),
  eventController.updateEventById,
);

eventRouter.delete(
  "/:id",
  authenticateUserWrapper("organizer"),
  eventController.deleteEventById,
);
