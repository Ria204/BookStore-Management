import AppError from "../../app/errors/AppError";
import { TLoginAuth, TUser } from "./auth.interface";
import { User } from "./auth.model";
import HttpStatus from "http-status";
import { createToken, createResetToken} from "./auth.utils";
import config from "../../app/config/config";
import jwt, { JwtPayload } from "jsonwebtoken";
import { sendMail } from "../../app/utils/sendEmail";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";



//Signup
const signup = async (payload : Partial<TUser>)=>{
    const isUserExists = await User.findOne({email : payload.email});

    if(isUserExists){
        throw new AppError(HttpStatus.CONFLICT, "User already exists");
    }

    const payloadData = {
        ...payload,
    };

    const result = await User.create(payloadData);

    return result;
};

//Login
const login = async (payload : TLoginAuth)=>{
    const user = await User.isUserExists(payload.email);

    if (!(await user)){
        throw new AppError(HttpStatus.NOT_FOUND, "User does not exists");
    };

    const isPasswordMatch = await User.isPasswordMatched(payload?.password, user?.password );

    if(!(await isPasswordMatch)){
        throw new AppError(HttpStatus.FORBIDDEN, "Password is not correct");
    };

    const jwtPayload = {
        role : user.role,
        email : user.email,
        userID : user._id.toString()
    };

    const accessToken = createToken(
        jwtPayload,
        config.jwt_access_secret,
        config.jwt_refresh_expires_in,
    );

     const refreshToken = createToken(
        jwtPayload,
        config.jwt_access_secret,
        config.jwt_refresh_expires_in,
    );

    return {
        accessToken,
        refreshToken,
        user : {
            _id : user._id,
            name : user.name,
            email : user.email,
            role : user.role
        }
    };

};

//Generating Refresh Token when the access token is expired
const refreshToken = async (token : string)=>{
    if(!token){
        throw new AppError(HttpStatus.UNAUTHORIZED, "You are not authorized to proceed!")
    };

    const decoded = jwt.verify(
        token, 
        config.jwt_access_secret as string
    ) as JwtPayload;

    const user = await User.isUserExists(decoded.email);

    if(!(await user)){
        throw new AppError(HttpStatus.NOT_FOUND, "User not found")
    }

    const jwtPayload = {
        userID : user._id.toString(),
        email : user.email,
        name : user.name,
        role : user.role
    };

    const accessToken = createToken(
        jwtPayload,
        config.jwt_access_secret,
        config.jwt_access_expires_in
    );

    return {
        accessToken
    };
};

//Forgot Password 
const forgetPassword = async (email : string)=>{
    const user = await User.isUserExists(email);

    if(!(await user)){
        throw new AppError(HttpStatus.NOT_FOUND, "User not found")
    }

    const jwtPayload = {
        email : user.email
    }; 

    const resetToken = createResetToken(
        jwtPayload,
        config.jwt_access_secret as string,
        "10m"
    );

    const resetLink = `${config.reset_password_url}?email=${user?.email}&token=${resetToken}`
     
    await sendMail(user?.email, "Reset your password", resetLink)
};

//Reset Password 
const resetPassword = async (payload : {email : string , newPassword : string}, token : string)=>{
    const user = await User.isUserExists(payload?.email);

    if(await (!user)){
        throw new AppError(HttpStatus.NOT_FOUND, "User not found!"); 
    };

    const decoded = jwt.verify(
        token,
        config.jwt_access_secret as string,
    ) as JwtPayload;

    if(payload?.email !== decoded?.email){
        throw new AppError(HttpStatus.FORBIDDEN, "You are forbidden");
    }

    const hashNewPassword = await bcrypt.hash(
        payload.newPassword,
        Number(config.bcrypt_salt_round)
    );


     const result = await User.findOneAndUpdate(   
    {
      email: decoded.email,         
    },
    {
        password: hashNewPassword,  
        passwordChangedAt: new Date(),
    },
  );    
};


//Change password
const changePassword = async (userID : string , payload : {currentPassword : string, newPassword : string},)=>{
    const user = await User.findById(userID).select("+password");
    console.log(user);


    if(!user){
        throw new AppError(HttpStatus.NOT_FOUND, "User not found!");
    }

    const isPasswordMatched =  bcrypt.compare(
        payload?.currentPassword,
        user.password
    );

    if(!isPasswordMatched){
        throw new AppError(HttpStatus.BAD_REQUEST, "Current password is incorrect!",
    );
    }

    const hashNewPassword = await bcrypt.hash(
        payload?.newPassword,
        Number(config.bcrypt_salt_round)
    );

    const result = await User.findByIdAndUpdate(userID, {
        password: hashNewPassword,  
        passwordChangedAt: new Date(),
    });
}


export const authService = {
    signup,
    login,
    refreshToken,
    forgetPassword,
    resetPassword,
    changePassword
};
 

