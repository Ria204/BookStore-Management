import AppError from "../../app/errors/AppError.js";
import { TAuthor } from "./author.interface.js"
import AuthorModel from "./author.model.js";
import HttpStatus from "http-status";

//Creating Author
const AddAuthor = async (payload : TAuthor) =>{ 
    //checking if email already exists
    const existsEmail = await AuthorModel.findOne({email : payload.email});

    if(existsEmail){
        throw new AppError(HttpStatus.BAD_REQUEST, "Author with this Email ID already exists")
    } 

    const result = await AuthorModel.create(payload);
    return result 
};

//Getting all authors
const AllAuthor = async ()=>{
    const result = await AuthorModel.find();
    return result;
};

//Getting authors by ID
const AuthorID = async (id : string) => {
    const result = await AuthorModel.findById(id);
    if (!result){
        throw new AppError(HttpStatus.NOT_FOUND, "Author not found");
    }
    return result;
};

//Updating Author
const UpdateAuthor = async (id : string, payload: TAuthor)=>{
    const result = await AuthorModel.findByIdAndUpdate(id , payload, {
        new : true,
        runValidators : true
    });
if(!result){
    throw new AppError(HttpStatus.NOT_FOUND, "Author not found");
};
    return result;
};

//Deleting Author
const DeleteAuthor = async (id : string)=>{
    const result = await AuthorModel.findByIdAndDelete(id);
    if(!result){
    throw new AppError(HttpStatus.NOT_FOUND, "Author not found");
};
    return result;
};

export const AuthorService = {
    AddAuthor,
    AllAuthor,
    AuthorID,
    UpdateAuthor,
    DeleteAuthor
}