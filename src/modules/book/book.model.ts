import { TBook } from "./book.interface.js";
import { model, Schema } from "mongoose";

const bookSchema = new Schema<TBook>(
  {
    title: {
      type: String,
      trim: true,
      maxLength: 100,
    },

    slug: {
      type: String,
      trim: true,
      maxLength: 100,
      unique: true,
    },

    ISBN: {
      type: String,
      trim: true,
      unique: true,
    },

    author: {
      type: Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxLength: 200,
    },

    coverImage: {
      type: String,
    },

    category: {
      type: String,
      trim: true,
      maxLength: 100,
    },

    language: {
      type: String,
      trim: true,
    },

    publisher: {
      type: String,
      trim: true,
      maxLength: 100,
    },

    publicationDate: {
      type: Date,
    },

    edition: {
      type: String,
      trim: true,
      maxLength: 100,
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
      trim: true,
      maxLength: 300,
    },

    tags: {
      type: String,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// automatically exclude soft-deleted books from queries
function excludeDeleted(this: any) {
  this.where({
    isDeleted: { $ne: true },
  });
}

// apply the soft-delete filter to all find() queries
bookSchema.pre("find", excludeDeleted);

// apply the soft-delete filter to all findOne() queries
bookSchema.pre("findOne", excludeDeleted);

export const bookModel = model<TBook>("Books", bookSchema);
