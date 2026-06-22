import { model, Schema, Types } from "mongoose";
import { TAuthor } from "./author.interface.js";
import { string } from "zod";

//defining Author Schema
const authorSchema = new Schema<TAuthor>(
  {
    userId: {
      type: Types.ObjectId,
      required: true,
      ref: "User",
    },

    bio: {
      type: String,
      trim: true,
    },

    birthdate: {
      type: Date,
    },

    nationality: {
      type: String,
      trim: true,
    },

    gender: {
      type: String,
      trim: true,
    },

    profileImage: {
      type: String,
    },

    website: {
      type: String,
      trim: true,
    },

    socialLinks: {
      type: [String],
      trim: true,
    },

    awards: {
      type: [String],
      trim: true,
    },

    yearsOfExperience: {
      type: Number,
    }
  },
  { timestamps: true },
);

const authorModel = model<TAuthor>("Author", authorSchema);

export default authorModel;
