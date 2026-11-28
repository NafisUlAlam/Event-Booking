import AppError from "../../utils/appError/appError";
import { ICreateEvent, IEvent } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async (eventObj: ICreateEvent, id: number) => {
  try {
    const result = await eventRepository.createEvent(eventObj, id);
    //console.log(result.rows[0]);
    if (result.rows.length === 0) throw new AppError(400, "validation failure");
    return result.rows[0];
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const getAllEvents = async (search?: string) => {
  try {
    const result = await eventRepository.getAllevents(search);
    return result.rows;
    //console.log("service ", result.rows);
  } catch (error) {
    //console.log("event service error", error);
    throw error;
  }
};

const getEventById = async (id: string | string[] | undefined) => {
  try {
    const convertedId = Number(id);
    console.log("convertedid", convertedId);
    if (isNaN(convertedId)) throw new AppError(400, "invalid id");
    const result = await eventRepository.getEventById(convertedId);
    if (result.rowCount === 0) throw new AppError(404, "event not found");
    const result2 = result.rows[0];
    const organizer = {
      id: result2.user_id,
      name: result2.name,
      email: result2.email,
    };
    //console.log("service", result2);
    return {
      id: result2.id,
      title: result2.title,
      description: result2.description,
      category: result2.category,
      date: result2.date,
      location: result2.location,
      total_seats: result2.total_seats,
      available_seats: result2.available_seats,
      price: result2.price,
      organizer_id: result2.organizer_id,
      organizer,
      created_at: result2.created_at,
      updated_at: result2.updated_at,
    };
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};
export const eventService = { createEvent, getAllEvents, getEventById };
