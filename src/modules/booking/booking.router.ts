import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authenticateUserWrapper } from "../../middleware/authMiddleware";

export const bookingRouter = Router();

bookingRouter.post(
  "/",
  authenticateUserWrapper("attendee", "organizer"),
  bookingController.bookTickets,
);

bookingRouter.get(
  "/",
  authenticateUserWrapper("attendee", "organizer"),
  bookingController.getBookingsById,
);

bookingRouter.patch(
  "/:id/cancel",
  authenticateUserWrapper("attendee", "organizer"),
  bookingController.cancelBookingById,
);
