import { Request } from "express";
import { JwtPayload } from "jsonwebtoken";

export type myJwtPayload = {
  id: number;
  role: "organizer" | "attendee";
} & JwtPayload;
declare global {
  namespace Express {
    interface Request {
      user?: myJwtPayload;
    }
  }
}
