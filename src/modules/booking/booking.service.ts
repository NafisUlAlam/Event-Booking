import AppError from "../../utils/appError/appError";
import { myJwtPayload } from "../../utils/customDeclarationTypes/custom";
import { ICreateBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

// inserting on bookings table
const bookTickets = async (
  event_id: number,
  tickets_booked: number,
  user: myJwtPayload,
) => {
  let result = await bookingRepository.getEventByID(event_id);
  if (result.rows.length === 0) throw new AppError(404, "event not found");
  if (result.rows[0].organizer_id === user.id)
    throw new AppError(403, "organizer booking own event");

  if (new Date(result.rows[0].date).getTime() <= Date.now())
    throw new AppError(400, " event already passed");
  if (result.rows[0].available_seats < tickets_booked)
    throw new AppError(400, "insufficient seats");
  const total_price = result.rows[0].price * tickets_booked;
  const res = await bookingRepository.decreaseAvailableSeats(
    tickets_booked,
    event_id,
  );
  if (res.rows.length === 0) throw new AppError(400, "could not write to db");
  const bookObj: ICreateBooking = {
    event_id,
    tickets_booked,
    attendee_id: user.id,
    status: "confirmed",
    total_price,
  };
  result = await bookingRepository.bookTickets(bookObj);
  return result.rows[0];
  //console.log(result);
};
export const bookingService = { bookTickets };
