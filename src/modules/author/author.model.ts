import { model, Schema } from "mongoose";
import { TAuthor } from "./author.interface.js";

//defining Author Schema
const authorSchema = new Schema<TAuthor>({
    name : {
        type : String,
        required : true,
        trim : true,
        maxLength : 100
    },

    email : {
        type : String,
        required : true,
        trim : true,
        unique : true,
        match: [/.+@.+\..+/, 'Email must contain an @ and be valid'],
    },

    bio :{
        type : String,
        trim : true,
    },

    birthdate : {
        type : Date,
    },

    nationality :{
        type : String,
        trim : true,
    },

    gender : {
        type : String,
        trim : true,
    },

    profileImage : {
        type: String,
    },

    website : {
        type: String,
        trim : true,
    },

    socialLinks : {
        type: [String],
        trim : true,
    },

    awards : {
        type: [String],
        trim : true,
    },

    yearsOfExperience : {
        type: Number,
    },

}, {timestamps : true} );

const AuthorModel = model<TAuthor>("Author", authorSchema);

export default AuthorModel;
