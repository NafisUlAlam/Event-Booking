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
export const bookingService = { bookTickets, getBookingsById };
