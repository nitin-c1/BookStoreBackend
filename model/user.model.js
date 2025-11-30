import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        trim: true,
    },
    email: {
        type: String,
        require: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        require: true,
        trim: true,
        minLength: 6
    },
    role: {
        type: String,
        enum: ['user','admin'],
        default: 'user'
    },
    orders: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order'
    }]
})

userSchema.pre("save", async function(next){
    this.password = await bcrypt.hash(this.password, 10);
})

userSchema.methods.matchPassword = async function (password) {
return bcrypt.compare(password, this.password);
};

const User = new mongoose.model("User", userSchema);

export default User;