import { RequestHandler } from "express";
import { eventService } from "./event.service";
import { errorResponse } from "../../utils/customResponse/errorResponse";
import { ICreateEvent, IEvent } from "./event.interface";
import { successResponse } from "../../utils/customResponse/successResponse";

const createEvent: RequestHandler = async (req, res) => {
  console.log("event controller", req.body, req.user);
  if (!req.user) return errorResponse(res, 400, false, `validation failure`);
  if (!req.body) return errorResponse(res, 400, false, `validation failure`);
  const event = req.body as ICreateEvent;
  const { id } = req.user;
  const result = await eventService.createEvent(event, id);
  console.log(result);
  successResponse(res, 201, true, "Event created successfully", result);
};

export const eventController = { createEvent };
