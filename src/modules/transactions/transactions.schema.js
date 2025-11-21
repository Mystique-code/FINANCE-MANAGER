import mongoose from "mongoose"

const transactionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0.01
    },
    type: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },
    category: {
        type: String,
        default: ""
    },
    date: {
        type: String,
        default: Date.now
    },
    userID:{type:Moongoose.schema.Types.ObjectId,
    required:true,
    ref:'User'}
})