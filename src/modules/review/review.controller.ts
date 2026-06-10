import { userInfo } from "node:os";
import catchAsync from "../../app/utils/catchAsync";
import { reviewService } from "./review.service";
import sendResponse from "../../app/utils/sendResponse";

//Adding the review
const addReview = catchAsync(async (req,res)=>{
    const result = await reviewService.addReview(req.params.bookId as any, req.user.userID, req.body);
    
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book review added successfully",
        data :  result
    });
});

//Updating the own review
const updateReview = catchAsync(async(req, res)=>{
    const result = await reviewService.updateReview(req.params.reviewId as any, req.user.userID, req.body)

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book review updated successfully",
        data :  result
    });

});


//Deleting own review
const deleteReview = catchAsync(async(req, res)=>{
    const result = await reviewService.deleteReview(req.params.reviewId as any, req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book review deleted successfully",
        data :  result
    });
});

// Calculate average rating and total reviews for a specific book
const averageRating = catchAsync(async(req,res)=>{
    const result = await reviewService.averageRating(req.params.bookId as any);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Book average review and total number of reviews retrieve successfully",
        data :  result
    });

});



export const reviewController = {
    addReview,
    updateReview,
    deleteReview,
    averageRating
}