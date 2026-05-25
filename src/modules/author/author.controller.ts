import catchAsync from "../../app/utils/catchAsync.js";
import { AuthorService } from "./author.service.js";
import sendResponse from "../../app/utils/sendResponse.js";

//Creating Author
const AddAuthor = catchAsync(async (req, res) => {
    const result = await AuthorService.AddAuthor(req.body);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author created Successfully",
        data :  result
    })
});

//Getting all authors
const AllAuthor = catchAsync(async (req,res)=>{
    const result = await AuthorService.AllAuthor();

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data retrieved successfully",
        data :  result
    })

}); 

//Getting authors by ID
const AuthorID = catchAsync(async (req,res)=>{
    const id = req.params.id;
    const result = await AuthorService.AuthorID(id as string);
 
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data retrieved successfully",
        data :  result
    })

});

//Updating author
const UpdateAuthor = catchAsync(async (req,res)=>{
    const id = req.params.id
    const result = await AuthorService.UpdateAuthor(id as string, req.body);
    
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data updated successfully",
        data :  result
    })

});

//Deleting Author
const DeleteAuthor = catchAsync(async (req,res)=>{
    const id = req.params.id;
    const result = await AuthorService.DeleteAuthor(id as string);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data deleted successfully",
        data :  result
    })
});




export const AuthorController = {
    AddAuthor,
    AllAuthor,
    AuthorID,
    UpdateAuthor,
    DeleteAuthor
}

