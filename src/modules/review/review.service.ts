import mongoose from "mongoose";
import AppError from "../../app/errors/AppError";
import { bookModel } from "../book/book.model";
import { TReview } from "./review.interface";
import { reviewModel } from "./review.model";
import HttpStatus from "http-status";

//Adding the review
const addReview = async (bookId: string, userId: string, payload: TReview) => {
  const isBookExists = await bookModel.findById(bookId);

  if (!isBookExists) {
    throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
  }

  const alreadyReviewed = await reviewModel.findOne({
    book: bookId,
    user: userId,
  });

  if (alreadyReviewed) {
    throw new AppError(HttpStatus.BAD_REQUEST,"You have already reviewed this book",
    );
  }

  const result = await reviewModel.create({
    ...payload,
    book: bookId,
    user: userId,
  });

  return result;
};

//Updating own review
const updateReview = async (
  reviewId: string,
  userId: string,
  payload: Partial<TReview>,
) => {
  const review = await reviewModel.findById(reviewId);

  if (!review) {
    throw new AppError(HttpStatus.NOT_FOUND, "Review not found");
  }

  if (review.user.toString() !== userId) {
    throw new AppError(HttpStatus.FORBIDDEN,"You can update only your own review",
    );
  }

  const result = await reviewModel.findByIdAndUpdate(reviewId, payload, {
    new: true,
    runValidators: true,
  });

  return result;
};

//Deleting own review
const deleteReview = async (reviewId: string, userId: string) => {
  const review = await reviewModel.findById(reviewId);

  if (!review) {
    throw new AppError(HttpStatus.NOT_FOUND, "Review not found");
  }

  if (review.user.toString() !== userId) {
    throw new AppError(
      HttpStatus.FORBIDDEN,
      "You can delete only your own review",
    );
  }

  const result = await reviewModel.findByIdAndDelete(reviewId);

  return result;
};

// Calculate average rating and total reviews for a specific book
const averageRating = async (bookId: string) => {
  const result = await reviewModel.aggregate([
    // Match reviews of the requested book
    {
      $match: {
        //Select only reviews of the requested book
        book: new mongoose.Types.ObjectId(bookId), //creating book variable and storing the bookId in the book variable
      },
    },
    // Group all matched reviews by book and calculate statistics
    {
      $group: {
        //Combine all matched reviews into one group
        // Group by book id
        _id: "$book", //grouping the _id with the book value stored above
        // Count total number of reviews
        averageRating: {
          //variable averageRating
          $avg: "$rating", //calculating the average of the key value stored in DB with the name of rating
        },
        // Count total number of reviews
        totalReviews: {
          //Count total number of reviews
          $sum: 1, //for every matched document, add 1 to get the total number of review
        },
      },
    },
  ]);

  // If no reviews exist for the book
  if (result.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
    };
  }

  return {
    averageRating: Number(result[0].averageRating.toFixed(1)),
    totalReviews: result[0].totalReviews,
  };
};

export const reviewService = {
  addReview,
  updateReview,
  deleteReview,
  averageRating,
};
