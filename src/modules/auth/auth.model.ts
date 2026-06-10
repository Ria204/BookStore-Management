import {Schema, model} from "mongoose";
import { TUser, userModel } from "./auth.interface";
import config from "../../app/config/config";
import bcrypt from "bcrypt";

const userSchema = new Schema<TUser, userModel>({
    name: {
        type : String,
        required : true,
        trim : true,
        maxLength : 100,
    },

    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        match: [/.+@.+\..+/, 'Email must contain an @ and be valid'],
        lowerCase : true,
    },

    phoneNumber : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'],
    },

    dateOfBirth : {
        type : Date,
    },

    city : {
       type : String,
    },
    pinCode : {
       type : String,
    },
    addressLine1 : {
       type : String,
    },
    addressLine2 : {
       type : String,
    },
    password : {
       type : String,
       required : true,
       select : false,
    },

    role : {
        type: String,
        enum : [ "author", "user"],
        default : "user",
    },
},  
    {
        timestamps : true,
    },
);

//before saving the data to DB, hashing the password
userSchema.pre("save", async function () {
    if(this.isModified("password")){
        this.password = await bcrypt.hash(
            this.password,
            Number(config.bcrypt_salt_round)
        );
    }
});

//Hide password after saving the data to DB
userSchema.post("save", function (info){
    info.password = "";
});


//Static Methods
//custom method for isUserExists
userSchema.statics.isUserExists = async function (email : string) {
    return await this.findOne({email}).select("+password");
};

//custom method for isPasswordMatched
userSchema.statics.isPasswordMatched = async function (plainTextPassword : string, hashPassword : string){
    return await bcrypt.compare (
        plainTextPassword,
        hashPassword
    )
};

//exporting model
export const User = model<TUser, userModel>("User", userSchema);
