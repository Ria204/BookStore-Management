import catchAsync from "../../app/utils/catchAsync.js";
import { authorService } from "./author.service.js";
import sendResponse from "../../app/utils/sendResponse.js";

//Creating Author
const addAuthor = catchAsync(async (req, res) => {
    const result = await authorService.addAuthor(req.body);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author created Successfully",
        data :  result
    })
});

//Getting all authors
const allAuthor = catchAsync(async (req,res)=>{
    const result = await authorService.allAuthor();

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data retrieved successfully",
        data :  result
    })

}); 

//Getting authors by ID
const authorID = catchAsync(async (req,res)=>{
    const id = req.params.id;
    const result = await authorService.authorID(id as string);
 
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data retrieved successfully",
        data :  result
    })

});

//Updating author
const updateAuthor = catchAsync(async (req,res)=>{
    const id = req.params.id
    const result = await authorService.updateAuthor(id as string, req.body);
    
    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data updated successfully",
        data :  result
    })

});

//Deleting Author
const deleteAuthor = catchAsync(async (req,res)=>{
    const id = req.params.id;
    const result = await authorService.deleteAuthor(id as string);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's data deleted successfully",
        data :  result
    })
});

//Dashboard Statistics
const getAuthorDashboard = catchAsync(async (req,res) =>{
    const result = await authorService.getAuthorDashboard(req.user.userID);

    sendResponse(res, {
        statusCode : 200,
        success : true,
        message : "Author's dashboard retrieve successfully",
        data :  result
    })

});


export const authorController = {
    addAuthor,
    allAuthor,
    authorID,
    updateAuthor,
    deleteAuthor,
    getAuthorDashboard
}

