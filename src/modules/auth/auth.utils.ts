import jwt from "jsonwebtoken";

export const createToken = (jwtPayload : {role : string, email : string, userID : string}, secret : any, expiresIn: any)=>{
    return jwt.sign(jwtPayload, secret, {expiresIn});
};


export const createResetToken = (jwtPayload : {email : string}, secret : any, expiresIn: any)=>{
    return jwt.sign(jwtPayload, secret, {expiresIn});
};


