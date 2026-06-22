import catchAsync from "../../app/utils/catchAsync.js";
import { bookService } from "./book.service.js";
import sendResponse from "../../app/utils/sendResponse.js";
import { id } from "zod/locales";

//Adding Book
const addBook = catchAsync(async (req,res)=>{
    const result = await bookService.addBook(req.body, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book added Successfully",
        data :  result
    })
});


//Get All Books 
const allBooks = catchAsync(async (req,res)=>{
    const result = await bookService.allBooks(req.headers.authorization as string);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book's data retrieved successfully",
        data :  result
    })
});

//Get book by ID
const singleBook = catchAsync(async(req,res)=>{
    const result = await bookService.singleBook(req.headers.authorization as string ,req.params.id);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book's data retrieved successfully",
        data :  result
    })
});

//For author to find their added books
const getMyBooks = catchAsync(async(req,res)=>{
    const result = await bookService.getMyBooks(req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book's data retrieved successfully",
        data :  result
    })
});

//Update book
const updateBook = catchAsync(async(req,res)=>{
    const id = req.params.id;
    const result = await bookService.updateBook(id as string, req.body, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book's data updated successfully",
        data :  result
    })

});

//Delete book
const deleteBook = catchAsync(async (req,res)=>{
    const id = req.params.id;
    const result = await bookService.deleteBook(id as string, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book's data deleted successfully",
        data :  result
    })

});


// Book Search & Filtering
const searchBooks = catchAsync(async (req,res)=>{
    const result = await bookService.searchBooks(req.query);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Books retrieved successfully",
        data :  result
    })

});

//Restoring deleted book by author
const restoreBook = catchAsync (async(req,res)=>{
    const result = await bookService.restoreBook(req.params.bookId as any, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book restored successfully",
        data :  result
    })

});


export const bookController = {
    addBook,
    allBooks,
    singleBook,
    getMyBooks,
    updateBook,
    deleteBook,
    searchBooks,
    restoreBook
};