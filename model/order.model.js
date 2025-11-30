import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'User'
    },
    book: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'Book'
    },
    book : [{
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'Book'
    }],
    
    totalPrice: {
        type: Number,
        require: true,
    },
    status: { 
        type: String,
        enum: ['placed','pending', 'shipped', 'delivered', 'cancelled'],
        default: 'placed'
    }
})

const Order = new mongoose.model("Order", orderSchema);

export default Order;