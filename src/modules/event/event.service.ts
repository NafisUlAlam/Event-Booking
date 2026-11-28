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
export const eventService = { createEvent, getAllEvents };
