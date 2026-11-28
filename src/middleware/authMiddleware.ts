import { NextFunction, RequestHandler } from "express";
import { extractToken } from "../utils/jwtHelpers/verifyToken";
import { errorResponse } from "../utils/customResponse/errorResponse";
import AppError from "../utils/appError/appError";
import { JwtPayload } from "jsonwebtoken";
import { myJwtPayload } from "../utils/customDeclarationTypes/custom";
import { Request, Response } from "express";
import { Role } from "../utils/customeTypes/role";
import { authRepository } from "../modules/auth/auth.repository";
export const authenticateUserWrapper = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    //console.log(req.body, req.headers.authorization);
    try {
      if (!req.headers.authorization)
        return errorResponse(res, 401, false, "missing/invalid token");
      let token: string | undefined = req.headers.authorization;
      if (token.includes("Bearer")) token = token.split(" ")[1];
      if (!token)
        return errorResponse(res, 401, false, "missing/invalid token");
      const decoded = extractToken(token) as myJwtPayload;
      //console.log(req.user.id, req.user.role);
      const result = await authRepository.findUserById(decoded.id);
      //console.log(result);
      if (!result.rowCount)
        return errorResponse(res, 400, false, `validation failure`);

      if (roles && !roles.includes(result.rows[0].role))
        return errorResponse(res, 403, false, `caller is not an ${roles[0]}`);

      req.user = decoded as myJwtPayload;
      next();
    } catch (error) {
      console.log("auth middleware error", error);
      throw new AppError(401, "missing/invalid token");
      //next();
    }
  };
};
