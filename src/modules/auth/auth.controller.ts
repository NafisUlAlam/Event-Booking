import { RequestHandler } from "express";
import AppError from "../../utils/appError/appError";
import { errorResponse } from "../../utils/customResponse/errorResponse";
import { authService } from "./auth.service";
import { successResponse } from "../../utils/customResponse/successResponse";
const signUpUser: RequestHandler = async (req, res, next) => {
  const { name, email, password, role } = req.body;
  const result = await authService.signUpUser(name, email, password, role);
  console.log("controller ", result);
  successResponse(res, 200, true, "User registered successfully", result);
};

const loginUser: RequestHandler = async (req, res, next) => {
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);
  //console.log("controller", result);
  successResponse(res, 200, true, "Login successful", result);
};

export const authController = {
  signUpUser,
  loginUser,
};
