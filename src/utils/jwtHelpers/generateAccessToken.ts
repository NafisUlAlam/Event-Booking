import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import config from "../../config";

//const options : SignOptions = {"expiresIn" : config.expires_in}
export const generateAccessToken = (user: JwtPayload) => {
  const options: SignOptions = { expiresIn: config.expires_in };
  const token = jwt.sign(user, config.jwt_secret as string, options);
  //console.log("token generated", token);
  return token;
};
