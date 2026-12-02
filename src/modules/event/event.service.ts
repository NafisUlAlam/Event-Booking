import AppError from "../../utils/appError/appError";
import { myJwtPayload } from "../../utils/customDeclarationTypes/custom";
import { ICreateEvent, IEvent } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async (eventObj: ICreateEvent, id: number) => {
  try {
    const { category, date, description, location, price, title, total_seats } =
      eventObj;
    if (
      !category ||
      category.trim().toLowerCase() === "null" ||
      !date ||
      !description ||
      description.trim().toLowerCase() === "null" ||
      !location ||
      location.trim().toLowerCase() === "null" ||
      !title ||
      title.trim().toLowerCase() === "null"
    )
      throw new AppError(
        400,
        "category, date, description, location,title can not be null or empty",
      );
    if (total_seats <= 0)
      throw new AppError(400, "validation failure", [
        {
          field: "total_seats",
          message: "Must be at least 1",
        },
      ]);
    if (price <= 0)
      throw new AppError(400, "validation failure", [
        {
          field: "price",
          message: "Must be at positive value",
        },
      ]);
    const result = await eventRepository.createEvent(eventObj, id);
    //console.log(result.rows[0]);
    if (result.rows.length === 0) throw new AppError(400, "validation failure");
    return result.rows[0];
  } catch (error) {
    //console.log(error);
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
    //console.log("convertedid", convertedId);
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

const updateEventById = async (
  id: string | string[] | undefined,
  user: myJwtPayload,
  payload: Partial<ICreateEvent>,
) => {
  try {
    if (id === undefined || Array.isArray(id))
      throw new AppError(400, "invalid id");
    const convertedId = Number(id);
    if (isNaN(convertedId)) throw new AppError(400, "invalid id");
    const event = await eventRepository.getEventById(convertedId);
    if (event.rows.length === 0) throw new AppError(404, "event not found");
    if (event.rows[0].organizer_id !== user.id)
      throw new AppError(403, "not the owner");
    if (payload === undefined || Object.keys(payload).length === 0)
      throw new AppError(400, "empty body");
    const sum = await eventRepository.getSumOfTicketsSold(convertedId);
    const totalConfirmedTickets = Number(sum.rows[0].total_confirmed_tickets);
    const { total_seats, category, date, description, location, price, title } =
      payload;
    let available_seats = undefined;
    if (total_seats !== undefined) {
      if (total_seats <= 0)
        throw new AppError(400, "total_seats can not be negative");
      available_seats = total_seats - totalConfirmedTickets;
      if (available_seats < 0)
        throw new AppError(400, "total_seats below tickets sold");
    }
    //console.log(payload.title?.length);
    if (category !== undefined && category?.length === 0)
      throw new AppError(400, "category can't be empty string");
    if (description !== undefined && description?.length === 0)
      throw new AppError(400, "description can't be empty string");
    if (location !== undefined && location?.length === 0)
      throw new AppError(400, "location can't be empty string");
    if (title !== undefined && title?.length === 0)
      throw new AppError(400, "title can't be empty string");
    if (date !== undefined && new Date(date).getTime() < Date.now())
      throw new AppError(400, "event date can not be in the past");
    if (price !== undefined && price <= 0)
      throw new AppError(400, "price must be positive");

    const result = await eventRepository.updateEventById(
      payload,
      available_seats,
      convertedId,
    );
    if (result.rows.length === 0)
      throw new AppError(500, "internal server error");
    return result.rows[0];
  } catch (error: any) {
    if (error?.routine === "DateTimeParseError")
      throw new AppError(400, "validation failure", [
        { field: "date", message: "invalid input syntax for date time" },
      ]);
    throw error;
  }
};

const deleteEventById = async (
  user: myJwtPayload,
  id: string | string[] | undefined,
) => {
  try {
    if (id === undefined || Array.isArray(id))
      throw new AppError(400, "invalid id");
    const convertedId = Number(id);
    if (isNaN(convertedId)) throw new AppError(400, "invalid id");
    const event = await eventRepository.getSingleEventById(convertedId);
    if (event.rows.length === 0) throw new AppError(404, "event not found");
    if (event.rows[0].organizer_id !== user.id)
      throw new AppError(403, "not the owner");
    //console.log(event.rows[0]);
    const confirmedBooking =
      await eventRepository.isConfirmedBooking(convertedId);
    console.log(confirmedBooking);
    if (confirmedBooking.rows[0].exists === true)
      throw new AppError(400, "event has confirmed bookings");
    const result = await eventRepository.deleteEventById(convertedId);
    if (result.rows.length === 0)
      throw new AppError(500, "internal server error");
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};
export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEventById,
  deleteEventById,
};
