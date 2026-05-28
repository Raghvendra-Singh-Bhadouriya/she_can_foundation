import dotenv from "dotenv"
dotenv.config();
import mongoose from "mongoose";
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import authModel from "../models/AuthSchema.js";
const router = express.Router();

router.post("/signup", async (req, res) => {
    try {
        const { name, email, mob, dob, password } = req.body;

        const formattedDOB = new Date(
            dob.split("-").reverse().join("-")
        )

        const existUser = await authModel.findOne({ email })
        if(existUser){
            return res.status(409).json({message: "User already registered, please login"})
        }

        const saltRounds = Number(process.env.SALT_ROUNDS) || 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const newUser = new authModel({
            name,
            email,
            mob,
            dob: formattedDOB,
            password: hashedPassword
        })

        await newUser.save();

        res.status(201).json({ message: "Registered successfully", newUser, success: true })
    } catch (error) {
        res.status(500).json({ message: `Internal server error ${error.message}`, success: false })
    }
})

router.post("/signin", async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!email){
            return res.status(400).json({message: `Email is required`, success: false})
        }

        if(!password){
            return res.status(400).json({message: `Password is required`, success: false})
        }

        const existUser = await authModel.findOne({ email })
        if(!existUser){
            return res.status(404).json({ message:`User not found, please registered first`})
        }

        const compare = await bcrypt.compare(password, existUser.password)
        if(!compare){
            return res.status(401).json({ message: `Password Incorrect`, success: false})
        }

        const accessToken = jwt.sign(
            {id: existUser._id, email: existUser.email},
            process.env.JWT_SECRET_KEY,
            {expiresIn: "1h"}
        )

        res.status(200).json({ message: "Login Successfully", accessToken, success: true})
    } catch (error) {
        res.status(500).json({message: `Internal Server error ${error.message}`})
    }
})


export default router;