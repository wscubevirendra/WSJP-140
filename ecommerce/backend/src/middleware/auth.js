import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";

async function protect(req, res, next) {
    try {
        console.log("protect middleware called");
        //get token from cookies
        const token = req.cookies.token
        console.log("token", token)

        // condition if token is not present

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized",
                success: false
            })
        }
        // verify token
        const decoded = jwt.verify(token, process.env.MY_JWT_SECRET);
        console.log("decoded", decoded)
        // find user by id and exclude password field
        const user = await UserModel.findById(decoded._id).select("-password");
        console.log("user", user)
        if (!user) {
            return res.status(401).json({
                message: "invalid token",
                success: false
            })
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("Error in protect middleware:", error);
        return res.status(401).json({
            message: "invalid token",
            success: false
        })
    }
}


export { protect }