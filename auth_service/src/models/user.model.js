import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        index: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: [6, "Password must at least 6 character long"],
        trim: true
    },
    username: {
        type: String,
        required: [true, "Username is required"],
        trim: true,
        minLength: [6, "Username must at least 6 character long"]
    }
}, {
    timestamps: true
})

const User = mongoose.model("user", userSchema);

export default User;