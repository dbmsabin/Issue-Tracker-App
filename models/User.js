import mongoose from "mongoose";
import bcrypt from "bcryptjs"; //bcryptjs is a library to help hash passwords
// Define User Schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: [3," Username must be at least 3 characters long"],
        required: true,
    },      
    email: {
        type: String,
        match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
        required: true,     
        unique: true,
    },
    password: {
        type: String,
        minlength: [6," Password must be at least 6 characters long"],
        required: true,
    },
    role: {
        type: String,
        enum: ["admin", "manager", "developer", "user"],
        default: "user",
        lowercase: true,
        trim: true,
    },
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function () { //.pre is a mongoose middleware that runs before saving a document
    if (!this.isModified("password")) return ; //if password is not modified, move to next middleware
    const salt = await bcrypt.genSalt(10); //salt is random data used as an additional input to a one-way function that "hashes" a password
    this.password = await bcrypt.hash(this.password, salt); 
    
    
});
// Method to compare password
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password); //this.password is the hashed password stored in DB and password is the plain text password to compare
}
const User = mongoose.model("User", userSchema);
export default User;
