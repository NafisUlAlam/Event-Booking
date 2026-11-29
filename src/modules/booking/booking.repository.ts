import { pool } from "../../utils/db/initDB";
import { ICreateBooking } from "./booking.interface";

const getEventByID = async (event_id: number) => {
  const result = await pool.query(
    `
        select * from events where id = $1
        `,
    [event_id],
  );
  return result;
};

const decreaseAvailableSeats = async (
  tickets_booked: number,
  event_id: number,
) => {
  const result = await pool.query(
    `
        update events 
        set available_seats = available_seats - $1
        where id = $2 returning *
        `,
    [tickets_booked, event_id],
  );
  return result;
};

const bookTickets = async (bookObj: ICreateBooking) => {
  const { event_id, attendee_id, status, tickets_booked, total_price } =
    bookObj;
  const result = await pool.query(
    `
        insert into bookings(event_id, attendee_id, status, tickets_booked, total_price)
        values
        ($1,$2,$3,$4,$5) returning *
        `,
    [event_id, attendee_id, status, tickets_booked, total_price],
  );
  return result;
};
export const bookingRepository = {
  bookTickets,
  getEventByID,
  decreaseAvailableSeats,
};
