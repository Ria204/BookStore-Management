import catchAsync from "../../app/utils/catchAsync";
import sendResponse from "../../app/utils/sendResponse";
import { wishlistService } from "./wishlist.service";

//Add books to wishlist
const addWishlist = catchAsync(async(req,res)=>{
    const result = await wishlistService.addWishlist(req.params.bookId as any, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book added in wishlist successfully",
        data :  result
    });
});

//Remove books from wishlist
const removeWishlist = catchAsync(async(req,res)=>{
    const result = await wishlistService.removeWishlist(req.params.bookId as any, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book deleted successfully",
        data :  result
    });
});

//View Wishlist
const viewWishlist = catchAsync(async(req,res)=>{
    const result = await wishlistService.viewWishlist(req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book wishlist retrieved successfully",
        data :  result
    });
});


export const wishlistController = {
    addWishlist,
    removeWishlist,
    viewWishlist
};