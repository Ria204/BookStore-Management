import { model, Schema } from "mongoose";
import { TWishlist } from "./wishlist.interface";

const wishlistSchema = new Schema<TWishlist>({
    user : {
        type : Schema.Types.ObjectId,
        ref : "user",
        required : true,
    },
    book : {
        type : Schema.Types.ObjectId,
        ref : "user",
        required : true,
    }
},
{
    timestamps : true,
});

wishlistSchema.index(
    {
        user : 1,
        book : 1
    },
    {
        unique : true,
    }
);

export const wishlistModel = model<TWishlist>("wishlist", wishlistSchema);