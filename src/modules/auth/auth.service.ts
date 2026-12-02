import bcrypt from "bcryptjs";
import AppError from "../../utils/appError/appError";
import { authRepository } from "./auth.repository";
import { generateAccessToken } from "../../utils/jwtHelpers/generateAccessToken";

const signUpUser = async (
  name: string,
  email: string,
  password: string,
  role?: string,
) => {
  //console.log(name, email, password);
  try {
    if (!role) role = "attendee";
    if (
      !(role === "attendee" || role === "organizer") ||
      !email.includes("@") ||
      !name ||
      !email ||
      !password
    ) {
      throw new AppError(400, "name/email/password required");
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = { name, email, password: hashPassword, role };
    const result = await authRepository.registerUserInDB(user);
    return result;
  } catch (error: any) {
    //console.log("from auth service", error);
    if (error.code === "23505")
      throw new AppError(409, "email already registered");
    throw error;
  }
};

const loginUser = async (email: string, password: string) => {
  try {
    if (!email.includes("@"))
      throw new AppError(400, "please provide a valid email");
    const users = await authRepository.findUserByEmail(email);
    if (users.length === 0)
      throw new AppError(401, "invalid email or password");
    const user = users[0];
    //console.log("auth service finding user with email", user);
    const match = await bcrypt.compare(password, user.password);
    //console.log(match);
    if (!match) throw new AppError(401, "invalid email or password");
    const token = generateAccessToken({
      id: user.id,
      role: user.role,
    });
    //console.log("token in service", token);
    delete user.password;
    delete user.created_at;
    delete user.updated_at;
    return { token, user };
  } catch (error) {
    //console.log("login user error", error);
    throw error;
  }
};
export const authService = {
  signUpUser,
  loginUser,
};
