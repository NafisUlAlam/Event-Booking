import { RequestHandler } from "express";
import { extractToken } from "../utils/jwtHelpers/verifyToken";
import { errorResponse } from "../utils/customResponse/errorResponse";
import AppError from "../utils/appError/appError";
import { JwtPayload } from "jsonwebtoken";
import { myJwtPayload } from "../utils/customDeclarationTypes/custom";

export const authenticateUser: RequestHandler = (req, res, next) => {
  //console.log(req.body, req.headers.authorization);
  try {
    if (!req.headers.authorization)
      return errorResponse(res, 401, false, "missing/invalid token");
    let token: string | undefined = req.headers.authorization;
    if (token.includes("Bearer")) token = token.split(" ")[1];
    if (!token) return errorResponse(res, 401, false, "missing/invalid token");
    const decoded = extractToken(token);
    req.user = decoded as myJwtPayload;
    console.log(req.user.id, req.user.role);
  } catch (error) {
    console.log("auth middleware error", error);
    throw new AppError(401, "missing/invalid token");
    //next();
  }
};
