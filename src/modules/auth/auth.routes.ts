import { Router } from "express";
import { authController } from "./auth.controller.js";
import validateRequest from "../../app/middlewares/validateRequest.js";
import { authValidation } from "./auth.validation.js";
import { userRole } from "./auth.constant.js";
import auth from "../../app/middlewares/auth.js";

const router = Router();

//Signup
router.post("/signup", validateRequest(authValidation.signupValidationSchema as any), authController.signup);

//Login
router.post("/login", validateRequest(authValidation.loginValidationSchema as any) ,authController.login);

//Refresh Token
router.post("/refresh-token",auth(userRole.author, userRole.user), authController.refreshToken);

//Forget Password
router.post("/forget-password", validateRequest(authValidation.forgetPasswordValidationSchema as any), authController.forgetPassword);

//Reset Password
router.post("/reset-password", validateRequest(authValidation.resetPasswordValidationSchema as any), authController.resetPassword);

//Change Password
router.post("/change-password", auth(userRole.author, userRole.user), authController.changePassword);



export const authorizationRoute = router;