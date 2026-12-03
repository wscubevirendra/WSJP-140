import UserModel from "../models/user.model.js";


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

        await UserModel.create({
            name,
            email,
            password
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

export const login = async (req, res) => {
    try {
        const {  email, password } = req.body;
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

        if(password !==user.password){
             return res.status(409).json({
                message: "Incorrect password",
                success: false
            })
        }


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

