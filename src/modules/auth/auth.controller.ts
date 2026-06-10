import catchAsync from "../../app/utils/catchAsync";
import sendResponse from "../../app/utils/sendResponse";
import { authService } from "./auth.service";
import config from "../../app/config/config";
import cookieParser from "cookie-parser";

//Signup
const signup = catchAsync (async (req, res) => {
    const result = await authService.signup(req.body);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "User created successfully",
        data : result,
    });
});

//Login
const login = catchAsync(async (req, res)=>{
    const result = await authService.login(req.body);

    const refreshToken = result.refreshToken;

    res.cookie("refreshToken", refreshToken, {
        secure : config.node_env === "production",
        httpOnly : true
    });

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Logged in successfully",
        data : result,
    });
});

const refreshToken = catchAsync(async (req,res)=>{
    const token = req.cookies.refreshToken;
    console.log(req.cookies);
    const result = await authService.refreshToken(token);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "New access token generated successfully.",
        data : result,
    });
});

//Forget Password
const forgetPassword = catchAsync(async(req,res)=>{
    const result = await authService.forgetPassword(req.body.email);
    
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Please check your email.",
        data : result,
    });

});

//Reset Password 
const resetPassword = catchAsync(async (req,res)=>{
    const token = req.headers.authorization;
    const result = await authService.resetPassword(req.body, token as string);
    
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Password reset successfully.",
        data : result,
    });
});

//Change Password
const changePassword = catchAsync(async (req,res)=>{
    const userId = req.user.userID;
    const result = await authService.changePassword(userId, req.body);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Password changed successfully!",
        data : result,
    });
});



export const authController = {
    signup,
    login,
    refreshToken,
    forgetPassword,
    resetPassword,
    changePassword
};
