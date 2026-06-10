import AppError from "../../app/errors/AppError.js";
import { bookModel } from "../book/book.model.js";
import { reviewModel } from "../review/review.model.js";
import { TAuthor } from "./author.interface.js";
import authorModel from "./author.model.js";
import HttpStatus from "http-status";

//Creating Author
const addAuthor = async (payload: TAuthor) => {
  //checking if email already exists
  const existsEmail = await authorModel.findOne({ email: payload.email });

  if (existsEmail) {
    throw new AppError(
      HttpStatus.BAD_REQUEST,
      "Author with this Email ID already exists",
    );
  }

  const result = await authorModel.create(payload);
  return result;
};

//Getting all authors
const allAuthor = async () => {
  const result = await authorModel.find();
  return result;
};

//Getting authors by ID
const authorID = async (id: string) => {
  const result = await authorModel.findById(id);
  if (!result) {
    throw new AppError(HttpStatus.NOT_FOUND, "Author not found");
  }
  return result;
};

//Updating Author
const updateAuthor = async (id: string, payload: TAuthor) => {
  const result = await authorModel.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!result) {
    throw new AppError(HttpStatus.NOT_FOUND, "Author not found");
  }
  return result;
};

//Deleting Author
const deleteAuthor = async (id: string) => {
  const result = await authorModel.findByIdAndDelete(id);
  if (!result) {
    throw new AppError(HttpStatus.NOT_FOUND, "Author not found");
  }
  return result;
};

//Dashboard Statistics
const getAuthorDashboard = async (authorId: string) => {

  // Count total active (non-deleted) books written by the author
  const totalBooks = await bookModel.countDocuments({
    author: authorId,
    isDeleted: false,
  });

  // Get all books belonging to the author
  const books = await bookModel.find({
    author: authorId,
  });

  // Extract only book IDs from the books array
  const bookIds = books.map((book) => book._id);

  // Count total reviews received across all author's books
  const totalReviewsReceived = await reviewModel.countDocuments({
    book: {
      $in: bookIds,
    },
  });

  // Calculate average rating across all author's books
  const averageRatingResult = await reviewModel.aggregate([

    // Select reviews that belong to the author's books
    {
      $match: {
        book: {
          $in: bookIds,
        },
      },
    },

    // Calculate the average of all ratings
    {
      $group: { 
        _id: null,      //putting all the documents in single group thats why null group is given so that mongoose put all the data in single group and then calculate average
        averageRating: {
          $avg: "$rating",
        },
      },
    },
  ]);

  // Return average rating rounded to one decimal place, otherwise 0
  const averageRating =
    averageRatingResult.length > 0
      ? Number(
          averageRatingResult[0].averageRating.toFixed(1)
        )
      : 0;

  // Find the book that has received the highest number of reviews
  const mostReviewedBookResult = await reviewModel.aggregate([

    // Select reviews that belong to the author's books
    {
      $match: {
        book: {
          $in: bookIds,
        },
      },
    },

    // Group reviews by book and count reviews for each book
    {
      $group: {         //grouping the review count of the every book example book 1 review : 2, book 2 review : 3
        _id: "$book",
        reviewCount: {
          $sum: 1,
        },
      },
    },

    // Sort books by review count in descending order
    {
      $sort: {
        reviewCount: -1,
      },
    },

    // Keep only the top reviewed book
    {
      $limit: 1,
    },

    // Looking for the book details from the books collection
    {
      $lookup: {
        from: "books",      //collection name
        localField: "_id",     //to look for what value in current aggregation
        foreignField: "_id",    //to look for what value in DB collection
        as: "book",     //storing the name as book
      },
    },
  ]);

  // Extract book title and review count from aggregation result other null
  const mostReviewedBook =
    mostReviewedBookResult.length > 0
      ? {
          title: mostReviewedBookResult[0].book[0]?.title,
          reviewCount: mostReviewedBookResult[0].reviewCount,
        }
      : null;

  // Return complete dashboard statistics
  return {
    totalBooks,
    totalReviewsReceived,
    averageRating,
    mostReviewedBook,
  };
};

export const authorService = {
  addAuthor,
  allAuthor,
  authorID, 
  updateAuthor,
  deleteAuthor,
  getAuthorDashboard,
};
