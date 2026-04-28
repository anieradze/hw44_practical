const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    user: String,
    rating: {
        type: Number,
        min: 1,
        max: 5,
    },
});

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    tags: [String],
    reviews: [reviewSchema],
});

module.exports = mongoose.model("Product", productSchema);