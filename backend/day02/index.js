import express from "express";
import mongoose from "mongoose";
const server = express();
server.use(express.json());

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        minLength: 4,
        maxLength: 20,
        required: true,
    },
    gender: {
        type: String,
        enum: ["male", "female"]
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    age: {
        type: Number,
        min: 18,
        max: 33,
    },
    city: {
        type: String,
        required: true,
        enum: ["jaipur", "jodhpur"],
        default: "jaipur"
    },
    status: {
        type: Boolean,
        default: true

    }
})

const StudentModel = mongoose.model("students", studentSchema);



server.post("/student/create", async (req, res) => {
    try {
        const { name, email, age, gender, city } = req.body;
        await StudentModel.create({
            name,
            age,
            city,
            gender,
            email
        })

        res.status(201).json({
            msg: "Student Account Create",
            success: true
        })



    } catch (error) {
        console.log(error)
        res.status(500).json({
            msg: "Internal Server Error",
            success: false
        })

    }

})

server.get("/student", async(req, res) => {
    try {
        const students = await StudentModel.find();
        res.status(200).json({
            msg: "Student Data Fetches",
            success: true,
            students
        })

    } catch (error) {
        res.status(500).json({
            msg: "Internal Server Error",
            success: false
        })
    }

})



server.listen(5000, () => {
    console.log("Server is running ")
})

mongoose.connect("mongodb://localhost:27017/collage").then(() => {
    console.log("Database is connected")
}).catch(() => {
    console.log("Unable to connect databse")
})