import express from "express";
import formModel from "../models/FormSchema.js";
const router = express.Router();

router.post("/query-form", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const newQuery = new formModel({
            name,
            email,
            message
        })

        await newQuery.save();

        res.status(201).json({message: `Form submitted successfully`, data: newQuery, success: true})
    } catch (error) {
        res.status(500).json({message: `Internal server error ${error.message}`})
    }
})

export default router;