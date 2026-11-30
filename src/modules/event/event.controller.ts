import { RequestHandler } from "express";
import { eventService } from "./event.service";
import { errorResponse } from "../../utils/customResponse/errorResponse";
import { ICreateEvent } from "./event.interface";
import { successResponse } from "../../utils/customResponse/successResponse";

const createEvent: RequestHandler = async (req, res) => {
  //console.log("event controller", req.body, req.user);
  if (!req.user) return errorResponse(res, 400, false, `validation failure`);
  if (!req.body) return errorResponse(res, 400, false, `validation failure`);
  const event = req.body as ICreateEvent;
  const { id } = req.user;
  const result = await eventService.createEvent(event, id);
  //console.log(result);
  successResponse(res, 201, true, "Event created successfully", result);
};

const getAllEvents: RequestHandler = async (req, res) => {
  //console.log("event controller", req.query.search);

  const search = req.query.search as string | undefined;
  const result = await eventService.getAllEvents(search);
  successResponse(res, 200, true, "Events retrieved successfully", result);
};

const getEventById: RequestHandler = async (req, res) => {
  const id = req.params.id;
  const result = await eventService.getEventById(id);
  successResponse(res, 200, true, "Event retrieved successfully", result);
};

const updateEventById: RequestHandler = async (req, res) => {
  //console.log(req.user, req.body, req.params.id);
  const id = req.params.id;
  const user = req.user!;
  const result = await eventService.updateEventById(id, user, req.body);
  successResponse(res, 200, true, "Event updated successfully", result);
};

const deleteEventById: RequestHandler = async (req, res) => {
  const user = req.user!;
  const id = req.params.id;
  const result = await eventService.deleteEventById(user, id);
  successResponse(res, 200, true, "Event deleted successfully", null);
};
export const eventController = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEventById,
  deleteEventById,
};
