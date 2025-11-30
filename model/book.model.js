import mongoose from "mongoose";


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true,
    }, 
    author: {
        type: String,
        require: true,
    },
    price: {
        type: Number,
        require: true,
    },
    desc : {
        type: String,
        require: true
    },
    stock : {
        type: Number,
        require: true
    },
    language : {
        type: String,
        require: true
    },
    imageUrl : {
        type: String,
    }
})



const Book = new mongoose.model("Book", bookSchema);

export default Book;