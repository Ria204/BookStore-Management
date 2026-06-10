import AppError from "../../app/errors/AppError";
import { User } from "../auth/auth.model";
import { bookModel } from "../book/book.model";
import { wishlistModel } from "./wishlist.model";
import HttpStatus from "http-status";


//Add books to wishlist
const addWishlist = async (bookId : string, userId : string)=>{
    const book = await bookModel.findById(bookId);

    if(!book){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
    }

    //Book already added in wishlist of the user
    const bookExists = await wishlistModel.findOne({book : bookId, user : userId});

    if(bookExists){
        throw new AppError(HttpStatus.BAD_REQUEST, "Book already exists in wishlist");
    };

    const result = await wishlistModel.create({book : bookId, user : userId});

    return result
};

//Remove books from wishlist
const removeWishlist = async (bookId : string, userId : string)=>{
    const book = await bookModel.findById(bookId);

    if(!book){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found");
    }

    const result = await wishlistModel.findOneAndDelete({book : bookId, user : userId});

    if(!result){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found in wishlist");
    }

    return result
};

//View Wishlist
const viewWishlist = async (userId : string)=>{
    const result = await wishlistModel.find({user : userId});

    if(!result){
        throw new AppError(HttpStatus.NOT_FOUND, "Book not found in wishlist");
    }

    return result
};



export const wishlistService = {
    addWishlist,
    removeWishlist,
    viewWishlist
}