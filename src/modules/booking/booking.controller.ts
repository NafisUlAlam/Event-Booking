import { RequestHandler } from "express";
import { bookingService } from "./booking.service";
import { IBookTicket } from "./booking.interface";
import { myJwtPayload } from "../../utils/customDeclarationTypes/custom";
import { successResponse } from "../../utils/customResponse/successResponse";

const bookTickets: RequestHandler = async (req, res) => {
  const { event_id, tickets_booked } = req.body as IBookTicket;
  const user = req.user as myJwtPayload;
  const result = await bookingService.bookTickets(
    event_id,
    tickets_booked,
    user,
  );
  //console.log(result);
  successResponse(res, 201, true, "Tickets booked successfully", result);
};

const getBookingsById: RequestHandler = async (req, res) => {
  const { id } = req.user!;
  const result = await bookingService.getBookingsById(id);
  successResponse(res, 200, true, "Bookings retrieved successfully", result);
};
export const bookingController = { bookTickets, getBookingsById };
