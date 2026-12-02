import AppError from "../../utils/appError/appError";
import { myJwtPayload } from "../../utils/customDeclarationTypes/custom";
import { IBookingWithEvent, ICreateBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

// inserting on bookings table
const bookTickets = async (
  event_id: number,
  tickets_booked: number,
  user: myJwtPayload,
) => {
  if (typeof tickets_booked !== "number")
    throw new AppError(400, "validation failure", [
      { field: "tickets_booked", message: "must be number" },
    ]);
  if (tickets_booked <= 0)
    throw new AppError(400, "validation failure", [
      { field: "tickets_booked", message: "must be positive" },
    ]);
  if (typeof event_id !== "number")
    throw new AppError(400, "validation failure", [
      { field: "event_id", message: "must be number" },
    ]);
  let result = await bookingRepository.getEventByID(event_id);
  if (result.rows.length === 0) throw new AppError(404, "event not found");
  if (result.rows[0].organizer_id === user.id)
    throw new AppError(403, "organizer booking own event");

  if (new Date(result.rows[0].date).getTime() <= Date.now())
    throw new AppError(400, "event already passed");
  if (result.rows[0].available_seats < tickets_booked)
    throw new AppError(400, "insufficient seats");
  const total_price = result.rows[0].price * tickets_booked;
  const res = await bookingRepository.decreaseAvailableSeats(
    tickets_booked,
    event_id,
  );
  if (res.rows.length === 0) throw new AppError(400, "validation failure");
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

const getBookingsById = async (attendee_id: number) => {
  try {
    const result = await bookingRepository.getBookingsById(attendee_id);
    const bookings = result.rows.map((booking: IBookingWithEvent) => {
      return {
        id: booking.id,
        event: {
          id: booking.event_id,
          title: booking.event_title,
          date: booking.event_date,
          location: booking.event_location,
        },
        tickets_booked: booking.tickets_booked,
        total_price: booking.total_price,
        status: booking.status,
        created_at: booking.created_at,
      };
    });
    return bookings;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const cancelBookingById = async (
  booking_id: string | string[] | undefined,
  user: myJwtPayload,
) => {
  try {
    if (booking_id === undefined || Array.isArray(booking_id))
      throw new AppError(400, "invalid id");
    const id = Number(booking_id);
    if (isNaN(id)) throw new AppError(400, "invalid id");
    const booking = await bookingRepository.getBookingById(id);
    if (booking.rows.length === 0) throw new AppError(404, "booking not found");
    if (booking.rows[0].attendee_id !== user.id)
      throw new AppError(403, "booking belongs to another user");
    if (booking.rows[0].status === "cancelled")
      throw new AppError(409, "already cancelled");
    if (new Date(booking.rows[0].date).getTime() < Date.now())
      throw new AppError(400, "event already passed");
    const result = await bookingRepository.cancelBookingById(id);
    if (result.rows.length === 0)
      throw new AppError(500, "internal server error");
    return result.rows[0];
  } catch (error) {
    console.log(error);
    throw error;
  }
};
export const bookingService = {
  bookTickets,
  getBookingsById,
  cancelBookingById,
};
