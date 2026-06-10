import { Types } from "mongoose"

export type TReview = {
    book : Types.ObjectId,
    user : Types.ObjectId,
    rating : number,
    comment : string
};