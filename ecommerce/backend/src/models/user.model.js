
import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        addressLine: {
            type: String,
            trim: true,
        },
        city: {
            type: String,
            trim: true,
        },
        state: {
            type: String,
            trim: true,
        },
        country: {
            type: String,
            default: "India",
        },
        pincode: {
            type: String,
            trim: true,
        },
        isDefault: {
            type: Boolean,
            default: false,
        },
    },
    { _id: true }
);

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: 3,
            maxlength: 50,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        phone: {
            type: String,
            trim: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 8,

        },

        role: {
            type: String,
            enum: ["user", "admin", "superadmin"],
            default: "user",
        },
        // Email verification
        isVerified: {
            type: Boolean,
            default: false,
        },

        // OTP verification
        otp: {
            type: String,
            select: false,
        },

        otpExpire: {
            type: Date,
            select: false,
        },


        // User addresses
        addresses: [addressSchema],
        // Account status
        status: {
            type: Boolean,
            default: true,
        }
    },
    {
        timestamps: true,
    }
);


const UserModel = mongoose.model("User", userSchema);

export default UserModel;
