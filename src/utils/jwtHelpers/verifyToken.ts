import jwt, { JwtPayload } from "jsonwebtoken";
import config from "./../../config/index";

export const extractToken = (token: string) => {
  const decoded = jwt.verify(token, config.jwt_secret);
  return decoded;
};
