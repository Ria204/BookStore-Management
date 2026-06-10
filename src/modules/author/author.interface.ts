import { TUserRole } from "../auth/auth.interface"

export type TAuthor = {
    name : string,
    email : string,
    bio : string,
    birthdate : Date,
    nationality : string,
    gender : string,
    profileImage : string,
    website : string,
    socialLinks : string[],
    awards : string[],
    yearsOfExperience : number,
    createdAt : Date,
    updatedAt : Date
    role : TUserRole,
    password : string,

}