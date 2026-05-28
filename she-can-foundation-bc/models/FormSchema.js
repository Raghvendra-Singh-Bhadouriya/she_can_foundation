import mongoose from "mongoose";


const FormSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, unique: true, required: true, lowercase: true},
    message: {type: String}
}, {
    versionKey: false,
    timestamps: true
})

const formModel = mongoose.model("Form", FormSchema)
export default formModel;
