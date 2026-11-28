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
export const eventRepository = { createEvent };
