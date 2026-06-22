import { Types } from "mongoose";

export type TAuthor = {
    userId: Types.ObjectId;
    bio? : string,
    birthdate? : Date,
    nationality? : string,
    gender? : string,
    profileImage? : string,
    website? : string,
    socialLinks? : string[],
    awards? : string[],
    yearsOfExperience? : number,
    createdAt? : Date,
    updatedAt? : Date

}