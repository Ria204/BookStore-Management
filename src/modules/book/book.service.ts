import {bookModel} from "./book.model.js";
import { TBook } from "./book.interface.js";
import AppError from "../../app/errors/AppError.js";
import HttpStatus from "http-status";

//Adding Book
const addBook = async (payload : TBook)=>{
    const titleExists = await bookModel.findOne({title : payload.title});
    if (titleExists){
        throw new AppError(HttpStatus.BAD_REQUEST, "Book with this title already exists")
    };

    const result = await bookModel.create(payload);
    return result;
}

//Get All Books
const allBooks = async ()=>{
    const result = await bookModel.find();
    return result;
}

//Get book by ID
const singleBook = async (id : string)=>{
    const result = await bookModel.findById(id);
    
    if(!result){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found")
    }

    return result;
};

//Update book
const updateBook = async (id : string, payload : TBook )=>{
    const result = await bookModel.findByIdAndUpdate(id , payload, {
        new : true,
        runValidators : true
    });

     if(!result){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found")
    }

    return result;

};

//Delete book
const deleteBook = async (id : string)=>{
    const result = await bookModel.findByIdAndDelete(id);
    
     if(!result){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found")
    }

    return result;

}

export const bookService = {
    addBook,
    allBooks,
    singleBook,
    updateBook,
    deleteBook
}