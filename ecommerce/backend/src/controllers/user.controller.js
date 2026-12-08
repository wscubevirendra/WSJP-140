import UserModel from "../models/user.model.js";
import Cryptr from "cryptr"
const cryptr = new Cryptr(process.env.SECRET_KEY);
import { sendEmail } from "../services/email.service.js";
import jwt from "jsonwebtoken";




export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All field are required",
                success: false
            })
        }

        const user = await UserModel.findOne({ email })
        if (user) {
            return res.status(409).json({
                message: "Account already exist try with email id",
                success: false
            })
        }

        //password(1232sq2332)===>232qwasdasq1234ewdasswasdsaadswe
        const cryptrPassword = cryptr.encrypt(password)
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpire = Date.now() + 5 * 60 * 1000;
        //10:54 --10:59
        const mailResponse = await sendEmail({
            to: email,
            type: "otp",
            data: {
                otp: otp,
            },
        });

        console.log(mailResponse)

        await UserModel.create({
            name,
            email,
            password: cryptrPassword,
            otp,
            otpExpire
        })

        return res.status(201).json({
            message: "User account create successfully",
            success: true
        })

    } catch (error) {
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })

    }
}

export const getMe = async (req, res) => {
    try {
        console.log("getMe called");
        const user = req.user;
        console.log(user,"check auth user");
        res.status(200).json({
            message: "User Data Fetched",
            success: true,
            user
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "All field are required",
                success: false
            })
        }

        const user = await UserModel.findOne({ email })
        if (!user) {
            return res.status(409).json({
                message: "Account not exist",
                success: false
            })
        }

        //12345678 !=12345y6rtgfdsdfsghdrewrtyref

        if (password !== cryptr.decrypt(user.password)) {
            return res.status(409).json({
                message: "Incorrect password",
                success: false
            })
        }

        if (!user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "Please verify your account",
            });
        }

        const jwt_token = jwt.sign(
            {
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
            process.env.MY_JWT_SECRET,
            { expiresIn: "30d" }
        );


        res.cookie('token', jwt_token, {
            maxAge: 30 * 24 * 60 * 60 * 1000, // Expires in 30 days (in milliseconds)
            httpOnly: true,              // Prevents client-side JS from reading it (protects against XSS)
            secure: false,                // Sends cookie only over HTTPS (set to false for local HTTP testing)
            sameSite: 'strict'           // Helps protect against CSRF attacks
        });

        return res.status(200).json({
            message: "Login  successfully",
            success: true
        })

    } catch (error) {
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })

    }
}

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        console.log(email, otp)
        if (!email || !otp) {
            return res.status(400).json({
                message: "All field are required",
                success: false
            })
        }

        // Find user
        const user = await UserModel.findOne({ email });


        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }


        if (user.otp != otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        // Check OTP expiry
        if (Date.now() > user.otpExpire) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired",
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "User already verified",
            });
        }

        // Verify user email
        user.isVerified = true;
        user.otp = null;
        user.otpExpire = null;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Email verified successfully",
        });

    } catch (error) {
        console.error("Error verifying OTP:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const read = async (req, res) => {
    try {
        const users = await UserModel.find();

        res.status(200).json({
            message: "Users Data Fetched",
            success: true,
            users
        })

    } catch (error) {
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

export const readById = async (req, res) => {
    try {
        const id = req.params.id
        const user = await UserModel.findById({ _id: id });
        if (!user) {
            return res.status(404).json({
                message: "No Data Found",
                success: false
            })
        }

        res.status(200).json({
            message: "User Data Fetched",
            success: true,
            category
        })

    } catch (error) {
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false
        })
    }
}

