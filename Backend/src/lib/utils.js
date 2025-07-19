import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config();
export const generatetoken =  (userId,res) => {
        const token = jwt.sign({userId},process.env.JWT_SECRET,{
               expiresIn:"7d"
        })
        res.cookie("jwt",token,{
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly:true, //prevents xss attacks cross-site scripting attacks 
            sameSite: "Strict", // csrf attacts cross-site request forgery attacks 
            secure: process.env.NODE_ENV !== "development"
        });
        return token;
}; 