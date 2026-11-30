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

const getBookingsById = async (attendee_id: number) => {
  const result = await pool.query(
    `
    select
    bookings.id as id,
    bookings.tickets_booked as tickets_booked,
    bookings.total_price as total_price,
    bookings.status as status,
    bookings.created_at as created_at,
    events.id as event_id,
    events.title as event_title,
    events.date as event_date,
    events.location as event_location 
    from bookings
    join events
    on bookings.event_id = events.id
    where
    attendee_id = $1
    order by bookings.created_at desc
    `,
    [attendee_id],
  );
  return result;
};
export const bookingRepository = {
  bookTickets,
  getEventByID,
  decreaseAvailableSeats,
  getBookingsById,
};
