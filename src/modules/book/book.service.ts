import { bookModel } from "./book.model.js";
import { TBook } from "./book.interface.js";
import AppError from "../../app/errors/AppError.js";
import HttpStatus from "http-status";
import { Types } from "mongoose";
import authorModel from "../author/author.model.js";
import { truncate } from "node:fs";

//Adding Book
const addBook = async (payload: TBook, authorId: string) => {
  (payload as any).author = authorId;
  const titleExists = await bookModel.findOne({ title: payload.title });
  if (titleExists) {
    throw new AppError(
      HttpStatus.BAD_REQUEST,
      "Book with this title already exists",
    );
  }

  const result = await bookModel.create(payload);
  return result;
};

//Get All Books
const allBooks = async () => {
  const result = await bookModel.find();
  return result;
};

//Get book by ID
const singleBook = async (id: string) => {
  const result = await bookModel.findById(id);

  if (!result) {
    throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
  }

  return result;
};

//Update book
const updateBook = async (id: string, payload: TBook, authorId: string) => {
  (payload as any).author = authorId;

  const book = await bookModel.findById(id);

  if (!book) {
    throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
  }

  if (book.author.toString() !== authorId) {
    throw new AppError(
      HttpStatus.FORBIDDEN,
      "You can update only your own books",
    );
  }

  const result = await bookModel.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (!result) {
    throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
  }

  return result;
};

//Delete book
const deleteBook = async (id: string, authorId: string) => {
  const book = await bookModel.findById(id);

  if (!book) {
    throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
  }

  if (book.author.toString() !== authorId) {
    throw new AppError(HttpStatus.FORBIDDEN,"You can delete only your own books",
    );
  }

  const result = await bookModel.findByIdAndUpdate(
    id,
    {
      isDeleted: true,
    },
    {
      new: true,
      runValidators : true
    },
  );

  if (!result) {
    throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
  }

  return result;
};

// Book Search & Filtering
const searchBooks = async (query: Record<string, any>) => {
  const { search, category, minPrice, maxPrice } = query;

  //Author is an object ID in the schema of book so we are obtaining the object id of the author
  const author = await authorModel
    .find({ name: new RegExp(search, "i") })
    .select("_id");

  const authorId = author.map((author) => author._id);

  const filter: any = {};

  if (search) {
    filter.$or = [
      //$or refering condition 1 or condition 2
      { title: new RegExp(search, "i") }, //condition 1 //$RegExp Regular Expression Ye JavaScript mein pattern matching ke liye use hota hai.
      { author: { $in: authorId } }, //condition 2 //"i" means case insensitive example all are same atomic Atomic ATOMIC aToMiC,
    ];
  }

  if (category) {
    filter.category = category;
  }

  if (minPrice || maxPrice) {
    filter.price = {};

    if (minPrice) {
      filter.price.$gte = Number(minPrice); //$gte = Greater Than Equal To
    }

    if (maxPrice) {
      filter.price.$lte = Number(maxPrice); //$lte = less Than Equal To
    }
  }

  const result = await bookModel.find(filter);

  return result;
};

//Restoring deleted book by author
const restoreBook = async (bookId : string, authorId : string)=>{
    const result = await bookModel.findOneAndUpdate(
        {
            book : bookId,
            author : authorId,
            isDeleted : true
        },
        {
            isDeleted : false
        },
        {
            new : true,
            runValidators : true
        }
    )

    return result;
}


export const bookService = {
  addBook,
  allBooks,
  singleBook,
  updateBook,
  deleteBook,
  searchBooks,
  restoreBook
};
