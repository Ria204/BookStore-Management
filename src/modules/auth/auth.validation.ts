import {z} from "zod";

const signupValidationSchema = z.object({
  body: z.object({
        name : z.string({error : "Name is required"}),
        email : z.string({error : "Email is required"}),
        phoneNumber : z.string({error : "PhoneNumber is required"}),
        dateOfBirth : z.string().optional(),
        city : z.string().optional(),
        pinCode : z.string().optional(),
        addressLine1 : z.string().optional(),
        addressLine2 : z.string().optional(),
        password : z.string({error : "Password is required"}),
        role : z.string({error : "Role is required"}), 
     })
});

const loginValidationSchema = z.object({
    body : z.object({
        email : z.string({error : "Email is required"}),
        password : z.string({error : "Password is required"})
    })
});

const refreshTokenValidationSchema = z.object({
    cookies : z.object({
        refreshoToken : z.string({error : "Refresh Token is required"})
    })
});

const forgetPasswordValidationSchema = z.object({
    body : z.object({
        email : z.string({error : "Email is required" })
    })
});

const resetPasswordValidationSchema = z.object({
    body : z.object({
        email : z.string({error : "Email is required."}),
        newPassword : z.string({error : "Enter your new password."})
    })
});


export const authValidation = {
    signupValidationSchema,
    loginValidationSchema,
    refreshTokenValidationSchema,
    forgetPasswordValidationSchema,
    resetPasswordValidationSchema
}