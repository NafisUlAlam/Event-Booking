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
  console.log(id);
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
export const eventRepository = { createEvent, getAllevents, getEventById };
