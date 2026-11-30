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

//this gets all the bookings based on attendee_id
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

// this gets a single booking by its id
const getBookingById = async (id: number) => {
  const result = await pool.query(
    `
  select bookings.id,
  bookings.attendee_id,
  bookings.event_id,
  bookings.tickets_booked,
  bookings.total_price,
  bookings.status,
  events.date 
  from bookings 
  join events 
  on bookings.event_id = events.id
  where bookings.id = $1
  `,
    [id],
  );
  return result;
};

//cancelling a single booking status to cancelled and returning the tickets_booked to the events available_seats
const cancelBookingById = async (id: number) => {
  const result = await pool.query(
    `
    with updated_bookings as
    (
    update bookings 
    set 
    status = 'cancelled',
    updated_at = now()
    where id = $1
    returning id, event_id, attendee_id,tickets_booked,total_price,status,
    created_at , updated_at  
    )

    update events 
    set available_seats = events.available_seats + updated_bookings.tickets_booked,
    updated_at = now()
    from updated_bookings
    where events.id = updated_bookings.event_id returning updated_bookings.*
    `,
    [id],
  );
  return result;
};
export const bookingRepository = {
  bookTickets,
  getEventByID,
  decreaseAvailableSeats,
  getBookingsById,
  cancelBookingById,
  getBookingById,
};
