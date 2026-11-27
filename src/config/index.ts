import dotenv from "dotenv";
import { SignOptions } from "jsonwebtoken";
import path from "path";
dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
  port: process.env.PORT,
  connection_string: process.env.DATABASE_URL,
  jwt_secret: process.env.JWT_SECRET as string,
  expires_in: process.env.JWT_EXPIRES_IN as NonNullable<
    SignOptions["expiresIn"]
  >,
};

export default config;
