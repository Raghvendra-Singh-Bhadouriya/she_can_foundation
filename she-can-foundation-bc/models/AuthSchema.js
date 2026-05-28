import mongoose from "mongoose";

const AuthSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, unique: true, required: true, lowercase: true},
    mob: {
        type: String,
        minLength: 10,
        maxLength: 10,
        required: true,
        trim: true,
        match: [/^\d{10}$/, "Please enter a valid 10-digit mobile number"]
    },
    dob: {
        type: Date, required: true
    },
    password: {type: String, required: true, trim: true}
}, {
    versionKey: false,
    timestamps: true
})

const authModel = mongoose.model("Auth", AuthSchema)

export default authModel;