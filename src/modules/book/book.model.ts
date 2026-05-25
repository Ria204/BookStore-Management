import { TBook } from "./book.interface.js";
import { model, Schema } from "mongoose";
import { Model } from "mongoose";

const bookSchema = new Schema<TBook>({
    title : {
        type : String,
        unique : true,
        trim : true,
        maxLength : 100,
    },

    slug : {
        type : String,
        trim : true,
        maxLength : 100,
    },

    ISBN : {
        type : String,
        trim : true,
    },

    author : {
        type : String,
    },
    
    description : {
        type : String,
        trim : true,
        maxLength : 200,
    },

    coverImage: {
      type: String,
    },

    genre: {
      type: String,
      trim : true,
      maxLength : 100,
    },

    language: {
      type: String,
      trim : true,
    },

    publisher: {
      type: String,
      trim : true,
      maxLength : 100,
    },

    publicationDate: {
      type: Date,
    },

    edition: {
      type: String,
      trim : true,
      maxLength : 100,
    },

    pageCount: {
      type: Number,
    },

    price: {
      type: Number,
    },

    discountPrice: {
      type: Number,
    },

    stockQuantity: {
      type: Number,
    },

    soldCount: {
      type: Number,
    },

    rating: {
      type: String,
    },

    reviews: {
      type: String,
      trim : true,
      maxLength : 300,
    },

    tags: {
      type: String,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const bookModel = model<TBook>("Books", bookSchema); 
        