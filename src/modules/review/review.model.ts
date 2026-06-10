import { model, Schema } from "mongoose";
import { TReview } from "./review.interface";

const reviewSchema = new Schema<TReview>({
    book : {
        type : Schema.Types.ObjectId,
        ref : "books",
        required : true,
    },
    user : {
        type : Schema.Types.ObjectId,
        ref :"user",
        required : true,
    },
    rating : {
        type : Number,
        required : true,
        min : 1,
        max : 5,
    },
    comment : {
        type : String,
        required : true,
        trim : true,
        maxLength : 200
    },
}, {
    timestamps : true,
}
);

//A user can review a book only once.  
reviewSchema.index(
    {
        book : 1,
        user : 1
    },
    {
        unique : true
    }
);


export const reviewModel = model<TReview>("reviews", reviewSchema);