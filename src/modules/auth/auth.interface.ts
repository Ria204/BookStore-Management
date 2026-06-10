import { Model } from "mongoose";
import { userRole } from "./auth.constant";

export type TLoginAuth = {
  email: string;
  password: string;
};

export type TUser = {
  _id: string;
  name: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date;
  city: string;
  pinCode: string;
  addressLine1: string;
  addressLine2: string;
  password: string;
  role: TUserRole;
  createdAt: Date;
  updatedAt: Date;
};

//custom method
export interface userModel extends Model<TUser> {
    isUserExists(email : string) : Promise<TUser>;
    isPasswordMatched(plainTextPassword : string, hashPassword : string) : Promise<boolean>;
};

export type TUserRole = keyof typeof  userRole;
