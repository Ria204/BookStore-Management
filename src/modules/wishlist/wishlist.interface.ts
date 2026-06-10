import { Types } from "mongoose"

export type TWishlist = {
    user : Types.ObjectId,
    book : Types.ObjectId
}