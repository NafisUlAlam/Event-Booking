import bcrypt from "bcryptjs";
import AppError from "../../utils/appError/appError";
import { authRepository } from "./auth.repository";

const signUpUser = async (
  name: string,
  email: string,
  password: string,
  role?: string,
) => {
  try {
    if (!role) role = "attendee";
    if (
      !(role === "attendee" || role === "organizer") ||
      !email.includes("@")
    ) {
      throw new AppError(400, "validation failure");
    }
    //if (!email.includes("@")) throw new AppError(400, "validation failure");
    const hashPassword = await bcrypt.hash(password, 10);
    const user = { name, email, password: hashPassword, role };
    const result = await authRepository.registerUserInDB(user);
    return result;
  } catch (error: any) {
    console.log("from auth service", error);
    if (error.code === "23505")
      throw new AppError(409, "email already registered");
    throw error;
  }
};

export const authService = {
  signUpUser,
};
