import { pool } from "../../utils/db/initDB";
import { ICreateEvent, IEvent } from "./event.interface";

const createEvent = async (eventObj: ICreateEvent, organizer_id: number) => {
  const { category, date, description, location, price, title, total_seats } =
    eventObj;
  const result = await pool.query(
    `
        insert into events(category, date, description, location, price, title, total_seats, organizer_id, available_seats) values ($1, $2, $3, $4, $5, $6, $7, $8, $9) returning *
        `,
    [
      category,
      date,
      description,
      location,
      price,
      title,
      total_seats,
      organizer_id,
      total_seats,
    ],
  );
  return result;
};

const getAllevents = async (search?: string) => {
  //console.log("repo", search);
  const result = await pool.query(
    `
        select * from events where $1::text is null or  title ilike $1 or description ilike $1 order by created_at desc;
        `,
    [search ? `%${search}%` : null],
  );
  return result;
};

const getEventById = async (id: number) => {
  //console.log(id);
  const result = await pool.query(
    `
        select events.*, 
        users.id as user_id,
        users.name,
        users.email 
        from events 
        join users 
        on events.organizer_id = users.id 
        where events.id = $1;
        `,
    [id],
  );
  return result;
};

const getSumOfTicketsSold = async (id: number) => {
  const result = await pool.query(
    `
    select sum(tickets_booked) as total_confirmed_tickets
    from bookings
    where event_id = $1 and status = 'confirmed'
    `,
    [id],
  );
  return result;
};

const updateEventById = async (
  payload: Partial<ICreateEvent>,
  available_seats: number | undefined,
  id: number,
) => {
  const { category, date, description, location, price, title, total_seats } =
    payload;
  const result = await pool.query(
    `
    update events 
    set 
    category = coalesce($1, category), 
    date = coalesce($2, date), 
    description = coalesce($3, description), 
    location = coalesce($4,location ), 
    price = coalesce($5,price ), 
    title = coalesce($6, title),
    total_seats = coalesce($7,total_seats ),
    available_seats = coalesce($8, available_seats),
    updated_at = now()
    where id = $9 returning *
    `,
    [
      category ?? null,
      date ?? null,
      description ?? null,
      location ?? null,
      price ?? null,
      title ?? null,
      total_seats ?? null,
      available_seats ?? null,
      id,
    ],
  );
  return result;
};

const getSingleEventById = async (id: number) => {
  return await pool.query(
    `
    select * from events 
    where id = $1
    `,
    [id],
  );
};

const isConfirmedBooking = async (id: number) => {
  return await pool.query(
    `
    select exists
    (select 1 from bookings
    where event_id = $1 and status = 'confirmed') as exists
    `,
    [id],
  );
};

const deleteEventById = async (id: number) => {
  return await pool.query(
    `
    delete from events where id = $1 returning *
    `,
    [id],
  );
};
export const eventRepository = {
  createEvent,
  getAllevents,
  getEventById,
  updateEventById,
  getSumOfTicketsSold,
  getSingleEventById,
  isConfirmedBooking,
  deleteEventById,
};
